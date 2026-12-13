"""Interpretation dispatcher: turns extracted features into an academic reading.

Order of preference in "auto" mode:
1. the local vision-language model (llama.cpp `llama-server` sidecar, an
   OpenAI-compatible endpoint at settings.local_llm_url), fully offline;
2. a cloud model, only if the user has entered their own key
   (Claude, OpenAI, Gemini, Mistral);
3. the deterministic rule-based text (core.local_interpretation), always
   available.

Every failure is logged and the next option is tried; the user always gets
a text.
"""

from __future__ import annotations

import json
import logging
import os

import httpx

from config import settings

logger = logging.getLogger(__name__)

SEMIOTIC_PROMPT = """You are an expert in social semiotics specialising in
Kress and van Leeuwen's visual grammar (Reading Images).

Extracted features:
{features_json}

{context_info}

Provide a {analysis_type} analysis covering:
- How meaning is constructed through this visual dimension
- Specific visual elements that carry semiotic weight
- The communicative strategy implied
- Reference methodological concepts by name (e.g., transactional narrative, demand/offer gaze, Given-New axis) without citing page or chapter numbers

The features were measured automatically and may be wrong: treat them as cues,
and say so where the image contradicts them.

{edition_note}
{language_note}
Write in academic {language_name}, approximately 150-200 words."""

CLOUD_PROVIDERS = ("anthropic", "openai", "gemini", "mistral")

# Keys entered in the app's Settings, held in memory only for this process.
_runtime_keys: dict[str, str] = {}

_ENV_KEYS = {
    "anthropic": "ANTHROPIC_API_KEY",
    "openai": "OPENAI_API_KEY",
    "gemini": "GEMINI_API_KEY",
    "mistral": "MISTRAL_API_KEY",
}


def set_api_keys(keys: dict[str, str]) -> None:
    """Replace the runtime API keys (called from the Settings endpoint)."""
    global _runtime_keys
    _runtime_keys = {k: v.strip() for k, v in keys.items() if v and v.strip()}


def _get_key(provider: str) -> str:
    return _runtime_keys.get(provider) or os.getenv(_ENV_KEYS[provider], "").strip()


# Book terms a model is given for each analysis, in the user's language.
_PROMPT_TERMS = {
    "representational": ("narrative", "conceptual", "transactional", "non_transactional",
                         "bidirectional", "reactional", "event", "mental", "verbal", "conversion",
                         "classificational", "analytical", "symbolic", "process", "participant",
                         "vector", "Actor", "Goal", "Reacter", "Phenomenon", "Senser", "Sayer",
                         "Carrier", "Possessive Attributes", "Symbolic Attribute"),
    "interactive": ("demand", "offer", "contact", "social distance", "intimate", "personal", "social",
                    "public", "close_up", "medium", "long", "attitude", "power", "involvement", "high",
                    "eye_level", "low", "frontal", "oblique", "viewer_power", "equality",
                    "subject_power", "modality", "coding orientation", "naturalistic", "sensory",
                    "technological", "abstract"),
    "compositional": ("information value", "salience", "framing", "centred", "polarized",
                      "centre_margin", "triptych", "given_new", "ideal_real", "Given", "New", "Ideal",
                      "Real", "Centre", "Margin", "Mediator", "reading path", "segregated", "separated",
                      "integrated", "colour:value", "colour:saturation", "colour:modulation",
                      "colour:differentiation", "colour:hue", "production technology"),
}


def language_note(lang: str, analysis_type: str | None = None, edition: str | None = None) -> str:
    """For a language other than English: write in it, keeping the book's terms in English.

    Empty for English, so the English prompt is unchanged. The methodological
    terms stay English in every language (owner's decision, 13/12/2026), as in
    the interface. JSON keys and codes a model must return stay English (said
    where a prompt asks for JSON).
    """
    from core.i18n import LANGUAGE_NAMES, term
    if lang == "en":
        return ""
    codes = _PROMPT_TERMS.get(analysis_type or "", ()) or tuple(dict.fromkeys(
        c for group in _PROMPT_TERMS.values() for c in group))
    names = ", ".join(term(c, "en", edition) for c in codes)
    return (f"Write the whole answer in {LANGUAGE_NAMES[lang]}, but keep the book's methodological "
            f"terms in English, as researchers cite them (for example: {names}).\n")


async def generate_interpretation(
    analysis_type: str,
    data: dict,
    img_base64: str | None = None,
    preferred_llm: str | None = None,
    image_description: str = "",
    language: str | None = None,
) -> str:
    """Return an interpretation from the best available engine (text only)."""
    text, _ = await interpret_with_engine(analysis_type, data, img_base64,
                                          preferred_llm, image_description, language)
    return text


async def interpret_with_engine(
    analysis_type: str,
    data: dict,
    img_base64: str | None = None,
    preferred_llm: str | None = None,
    image_description: str = "",
    language: str | None = None,
) -> tuple[str, str]:
    """An interpretation and the engine that wrote it ("rules" when no model answered).

    preferred_llm: "auto", "local_llm", a cloud provider name, or "rules".
    Defaults to settings.interpretation_llm.
    language: "en", "it", "fr" or "es"; defaults to the language set in Settings.
    """
    from core.edition import prompt_note
    from core.i18n import LANGUAGE_NAMES, resolve

    lang = resolve(language)
    preferred = preferred_llm or settings.interpretation_llm
    context_info = (
        f"Image context provided by the user: {image_description}\n"
        "Use this context to enrich your interpretation."
        if image_description else ""
    )
    prompt = SEMIOTIC_PROMPT.format(
        features_json=json.dumps(data, indent=2, default=str),
        analysis_type=analysis_type,
        context_info=context_info,
        edition_note=prompt_note(),
        language_note=language_note(lang, analysis_type),
        language_name=LANGUAGE_NAMES[lang],
    )

    for engine in engine_order(preferred):
        text = await _try_engine(engine, prompt, img_base64)
        if text:
            return text, engine

    from core.local_interpretation import generate_local_interpretation
    return generate_local_interpretation(analysis_type, data, lang), "rules"


_NOT_FOR_TEXT = ("saliency_map", "interpretation", "interpretation_engine", "interpretation_language")


def interpretation_features(analysis_type: str, data: dict) -> dict:
    """The part of a (corrected) result the interpretation is written from."""
    data = {k: v for k, v in data.items() if k not in _NOT_FOR_TEXT}
    return _representational_features(data) if analysis_type == "representational" else data


def _representational_features(data: dict) -> dict:
    """Same features as the analysis route: process vectors, not every edge.

    Vectors that realise a process are arms, eyelines and lines joining two
    participants; other diagonal lines are only counted.
    """
    vectors = data.pop("vectors", None)
    if not isinstance(vectors, list):
        return data
    process = [v for v in vectors if isinstance(v, dict)
               and (v.get("source") != "line" or v.get("to_participant") is not None)]
    data["vector_count"] = len(process)
    data["diagonal_lines"] = len(vectors) - len(process)
    data["process_vectors"] = [{"source": v.get("source"), "from": v.get("from_participant"),
                                "to": v.get("to_participant"), "drawn": bool(v.get("drawn"))}
                               for v in process]
    return data


def engine_order(preferred: str | None = None) -> list[str]:
    """Model engines to try, in order, for the chosen setting ("rules": none)."""
    preferred = preferred or settings.interpretation_llm
    if preferred == "auto":
        return ["local_llm", *CLOUD_PROVIDERS]
    if preferred == "rules":
        return []
    return [preferred]


def available_engines(preferred: str | None = None) -> list[str]:
    """Engines that can be called now: the local server is running, or a key is set."""
    return [e for e in engine_order(preferred)
            if (settings.local_llm_url if e == "local_llm" else e in CLOUD_PROVIDERS and _get_key(e))]


async def ask_models(prompt: str, img_base64: str | None = None,
                     preferred: str | None = None) -> tuple[str, str] | None:
    """The first model answer and the engine that gave it; None when no model answers."""
    for engine in engine_order(preferred):
        text = await _try_engine(engine, prompt, img_base64)
        if text:
            return text, engine
    return None


async def _try_engine(engine: str, prompt: str, img_base64: str | None) -> str | None:
    try:
        match engine:
            case "local_llm":
                if not settings.local_llm_url:
                    return None
                return await _openai_compatible(
                    f"{settings.local_llm_url.rstrip('/')}/v1/chat/completions",
                    None, settings.local_llm_model, prompt, img_base64, timeout=180.0,
                    extra={"chat_template_kwargs": {"enable_thinking": False}},
                )
            case "anthropic":
                key = _get_key("anthropic")
                if not key:
                    return None
                from core.llm_anthropic import call_claude
                return await call_claude(prompt, img_base64, key, settings.anthropic_model)
            case "openai":
                key = _get_key("openai")
                if not key:
                    return None
                return await _openai_compatible(
                    "https://api.openai.com/v1/chat/completions",
                    key, settings.openai_model, prompt, img_base64)
            case "mistral":
                key = _get_key("mistral")
                if not key:
                    return None
                return await _openai_compatible(
                    "https://api.mistral.ai/v1/chat/completions",
                    key, settings.mistral_model, prompt, img_base64)
            case "gemini":
                key = _get_key("gemini")
                if not key:
                    return None
                return await _gemini(key, prompt, img_base64)
            case _:
                logger.warning("Unknown interpretation engine %r", engine)
                return None
    except httpx.HTTPStatusError as e:
        logger.warning("Interpretation engine %s failed: HTTP %s", engine,
                       e.response.status_code)
    except (httpx.HTTPError, KeyError, IndexError, ValueError) as e:
        logger.warning("Interpretation engine %s failed: %s", engine, e)
    return None


async def _openai_compatible(url: str, key: str | None, model: str, prompt: str,
                             img_base64: str | None, timeout: float = 60.0,
                             extra: dict | None = None) -> str | None:
    """Chat-completions call shared by llama-server, OpenAI and Mistral."""
    content: list[dict] = []
    if img_base64:
        content.append({"type": "image_url",
                        "image_url": {"url": f"data:image/jpeg;base64,{img_base64}"}})
    content.append({"type": "text", "text": prompt})
    body = {"model": model, "messages": [{"role": "user", "content": content}],
            "max_tokens": 800, **(extra or {})}
    headers = {"Authorization": f"Bearer {key}"} if key else {}
    async with httpx.AsyncClient(timeout=timeout) as client:
        resp = await client.post(url, headers=headers, json=body)
        resp.raise_for_status()
        return resp.json()["choices"][0]["message"]["content"] or None


async def _gemini(key: str, prompt: str, img_base64: str | None) -> str | None:
    parts: list[dict] = []
    if img_base64:
        parts.append({"inline_data": {"mime_type": "image/jpeg", "data": img_base64}})
    parts.append({"text": prompt})
    async with httpx.AsyncClient(timeout=60.0) as client:
        resp = await client.post(
            "https://generativelanguage.googleapis.com/v1beta/models/"
            f"{settings.gemini_model}:generateContent",
            headers={"x-goog-api-key": key},  # header, never the URL (keeps keys out of logs)
            json={"contents": [{"parts": parts}],
                  "generationConfig": {"maxOutputTokens": 800}},
        )
        resp.raise_for_status()
        return resp.json()["candidates"][0]["content"]["parts"][0]["text"] or None
