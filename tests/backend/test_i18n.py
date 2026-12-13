"""Languages of the backend's texts: rule-based interpretation, reports, prompts, errors."""

import asyncio
import json
import re
import string
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parent.parent.parent / "backend"))

from config import settings
from core import i18n, interpretation
from core.i18n import MESSAGES, num, pct, term, tr, trn
from core.local_interpretation import generate_local_interpretation

ROOT = Path(__file__).resolve().parents[2]
OTHER = ("it", "fr", "es")

# English fixed phrases that must not survive in another language (the book's terms,
# e.g. "reading path", stay English by design; these are the sentences around them).
ENGLISH_PHRASES = ("The image", "The structure", "The composition", "The dominant", "The vertical angle",
                   "Framing analysis", "Participant roles", "No human faces",
                   "Interpretation", "Analyst review", "References", "Colour and materiality",
                   "Representational Analysis", "set by the analyst", "confirmed by the analyst",
                   "Generated:", "Page ")

DATA = {
    "representational": {"structure_type": "narrative", "narrative_subtype": "transactional",
                         "vector_count": 2, "dominant_direction": "diagonal",
                         "participants": [{"label": "person", "roles": ["Actor"]},
                                          {"label": "dog", "roles": ["Goal", "Possessive Attribute"]}]},
    "interactive": {"faces": [{"gaze_type": "demand"}, {"gaze_type": "offer"}], "vertical_angle": "high",
                    "horizontal_angle": "oblique", "modality_score": 0.6234,
                    "coding_orientation": "naturalistic"},
    "compositional": {"composition_type": "polarized", "polarization_axes": ["given_new", "ideal_real"],
                      "framing": {"disconnection_score": 0.7}, "reading_path": {"path_shape": "z_pattern"},
                      "verbal_text": {"text_share": 0.2, "ideal_real": "text_ideal_image_real",
                                      "given_new": "image_given_text_new", "framing": "integrated",
                                      "most_salient": "text"}},
}


def _placeholders(text: str) -> set[str]:
    return {f for _, f, _, _ in string.Formatter().parse(text) if f}


def _no_leftovers(text: str):
    assert text.strip()
    assert not re.search(r"\{[a-z_]+\}", text), text
    assert "interp." not in text and "rep." not in text and "cue." not in text


# --- Catalogs ---------------------------------------------------------------

def test_catalogs_have_the_same_keys_and_placeholders():
    """it/fr/es: the English report keys (bar labels drawn from terms) plus the interp.* templates."""
    en_keys = {k for k in MESSAGES["en"] if not k.startswith(("marker.", "colour."))}
    interp = {k for k in MESSAGES["it"] if k.startswith("interp.")}
    assert interp
    for lang in OTHER:
        keys = set(MESSAGES[lang])
        assert keys - interp == en_keys, (lang, sorted(keys ^ (en_keys | interp)))
        assert {k for k in keys if k.startswith("interp.")} == interp, lang
        for k in en_keys:
            assert _placeholders(MESSAGES[lang][k]) == _placeholders(MESSAGES["en"][k]), (lang, k)
        for k in interp:
            assert _placeholders(MESSAGES[lang][k]) == _placeholders(MESSAGES["it"][k]), (lang, k)


def test_backend_terms_mirror_the_frontend_table():
    ts = ROOT / "frontend" / "src" / "i18n" / "terms.ts"
    if not ts.exists():
        pytest.skip("frontend not present")
    body = ts.read_text().split("export const TERMS")[1].split("\n}\n")[0]
    table = {}
    for line in body.splitlines():
        m = re.match(r"^\s*('[^']+'|[\w]+):\s*\[(.*)\],?\s*$", line)
        if m:
            table[m.group(1).strip("'")] = tuple(re.findall(r"'([^']*)'", m.group(2)))
    assert table == i18n.TERMS


def test_number_and_plural_formats():
    assert num(0.625, 2, "en") == "0.62" or num(0.625, 2, "en") == "0.63"
    assert num(0.5, 2, "it") == "0,50" and num(0.5, 2, "fr") == "0,50"
    assert pct(0.123, 0, "en") == "12%" and pct(0.123, 0, "it") == "12%"
    assert pct(0.123, 0, "fr") == "12 %" and pct(0.123, 0, "es") == "12 %"
    assert trn("interp.n_faces", 1, "it") == "1 volto rilevato"
    assert trn("interp.n_faces", 0, "fr") == "0 visage détecté"  # French singular for 0
    assert trn("interp.n_faces", 2, "es") == "2 rostros detectados"


def test_terms_follow_the_edition():
    # Methodological terms stay English in every language; reading directions follow the language.
    assert term("modality", "it", "3rd") == "validity" and term("modality", "it", "2nd") == "modality"
    assert term("polarized", "fr", "3rd") == "oppositional"
    assert term("verbal", "es", "3rd") == "speech"
    assert term("linear_lr", "it") == "sinistra → destra"
    assert term("unknown_code", "it") == "unknown code"


def test_unknown_language_falls_back_to_settings(monkeypatch):
    monkeypatch.setattr(settings, "language", "fr")
    assert i18n.resolve(None) == "fr" and i18n.resolve("de") == "fr" and i18n.resolve("es") == "es"
    monkeypatch.setattr(settings, "language", "xx")
    assert i18n.current() == "en"


# --- Rule-based interpretation ------------------------------------------------

@pytest.mark.parametrize("edition", ["2nd", "3rd"])
@pytest.mark.parametrize("lang", OTHER)
def test_rule_based_interpretation_in_each_language(monkeypatch, lang, edition):
    monkeypatch.setattr(settings, "edition", edition)
    for kind, data in DATA.items():
        text = generate_local_interpretation(kind, data, lang)
        _no_leftovers(text)
        for phrase in ENGLISH_PHRASES:
            assert phrase not in text, (lang, kind, phrase)
        assert f"Kress & van Leeuwen, {'2021' if edition == '3rd' else '2006'}" in text
    full = generate_local_interpretation("full", DATA, lang)
    assert full.count("\n\n") == 2
    assert generate_local_interpretation("representational", {}, lang)


@pytest.mark.parametrize("lang", OTHER)
def test_rule_based_uses_the_book_terms(monkeypatch, lang):
    monkeypatch.setattr(settings, "edition", "3rd")
    rep = generate_local_interpretation("representational", DATA["representational"], lang)
    assert term("Actor", lang) in rep and term("Possessive Attribute", lang) in rep
    inter = generate_local_interpretation("interactive", DATA["interactive"], lang)
    assert term("modality", lang, "3rd") in inter and "0,62" in inter
    comp = generate_local_interpretation("compositional", DATA["compositional"], lang)
    assert term("polarized", lang, "3rd") in comp and term("given_new", lang) in comp
    monkeypatch.setattr(settings, "edition", "2nd")
    comp2 = generate_local_interpretation("compositional", DATA["compositional"], lang)
    assert term("polarized", lang, "2nd") in comp2


# Hand-written translations of the book's terms that must not come back (owner's decision,
# 13/12/2026: the methodological terms stay English in every language).
TRANSLATED_TERMS = {
    "it": ("Attore", "Meta", "Reagente", "Fenomeno", "Dato", "Nuovo", "Ideale", "Reale", "salienza",
           "incorniciatura", "percorso di lettura", "domanda", "offerta", "vettor", "partecipant"),
    "fr": ("Acteur", "But", "Réacteur", "Phénomène", "Donné", "Nouveau", "Idéal", "Réel", "saillance",
           "encadrement", "parcours de lecture", "demande", "offre", "vecteur"),
    "es": ("Meta", "Reactor", "Fenómeno", "Dado", "Nuevo", "prominencia", "prominente", "enmarcado",
           "recorrido de lectura", "demanda", "oferta", "vectores", "participantes"),
}


@pytest.mark.parametrize("edition", ["2nd", "3rd"])
@pytest.mark.parametrize("lang", OTHER)
def test_rule_based_keeps_the_terms_english(monkeypatch, lang, edition):
    monkeypatch.setattr(settings, "edition", edition)
    reactional = {**DATA["representational"], "narrative_subtype": "reactional"}
    texts = [generate_local_interpretation("full", DATA, lang),
             generate_local_interpretation("representational", reactional, lang),
             generate_local_interpretation("interactive", {"faces": []}, lang)]
    for text in texts:
        for word in TRANSLATED_TERMS[lang]:
            assert not re.search(rf"\b{word}", text), (lang, word, text)
    full = texts[0]
    for en in ("Actor", "Goal", "demand", "Given–New", "reading path", "framing", "salience",
               term("modality", lang, edition)):
        assert en in full, (lang, en)


def test_english_is_the_default(monkeypatch):
    monkeypatch.setattr(settings, "language", "en")
    text = generate_local_interpretation("compositional", DATA["compositional"])
    assert text.startswith("The composition is")
    monkeypatch.setattr(settings, "language", "it")
    assert generate_local_interpretation("compositional", DATA["compositional"]).startswith("La composizione")


# --- Language models ------------------------------------------------------------

def test_prompt_asks_for_the_language_and_gives_terms(monkeypatch):
    seen = []

    async def fake(engine, prompt, img):
        seen.append(prompt)
        return "ok"

    monkeypatch.setattr(interpretation, "_try_engine", fake)
    monkeypatch.setattr(settings, "edition", "3rd")
    asyncio.run(interpretation.interpret_with_engine("interactive", {"a": 1}, preferred_llm="anthropic",
                                                     language="it"))
    assert "Write in academic Italian" in seen[-1] and "Write the whole answer in Italian" in seen[-1]
    assert "keep the book's methodological terms in English" in seen[-1]
    assert "validity" in seen[-1] and "demand" in seen[-1] and "domanda" not in seen[-1]
    asyncio.run(interpretation.interpret_with_engine("interactive", {"a": 1}, preferred_llm="anthropic",
                                                     language="en"))
    assert "Write in academic English" in seen[-1] and "methodological terms" not in seen[-1]


def test_rules_fallback_is_in_the_language(monkeypatch):
    monkeypatch.setattr(settings, "local_llm_url", "")
    text, engine = asyncio.run(interpretation.interpret_with_engine(
        "compositional", DATA["compositional"], preferred_llm="rules", language="es"))
    assert engine == "rules" and text.startswith("La composición")


def test_relations_prompt_keeps_codes_english():
    from core.text_relations import build_prompt
    assert "reason" not in build_prompt("SALE").split("Judge the image itself")[-1]
    p = build_prompt("SALE", language="fr")
    assert "in French" in p and "English codes" in p and '"equal_independent"' in p


# --- Materiality cues ----------------------------------------------------------------

def test_cues_are_codes_rendered_in_the_language():
    from core.heuristics.materiality import cue_text
    assert cue_text({"key": "flat_share", "share": 0.42}, "en") == "42% of the image is flat, uniform colour"
    assert cue_text({"key": "flat_share", "share": 0.42}, "fr").startswith("42 %")
    assert "Photoshop" in cue_text({"key": "software", "software": "Photoshop"}, "es")


# --- Reports -------------------------------------------------------------------------

RESULTS = {
    "image_meta": {"width": 800, "height": 600, "format": "JPEG"},
    "representational": {**DATA["representational"], "interpretation": "Testo.", "interpretation_language": "it",
                         "participants": [{"label": "person", "confidence": 0.91, "is_human": True,
                                           "is_animal": False, "bbox": [0.1, 0.1, 0.5, 0.9], "roles": ["Actor"]}]},
    "interactive": {"vertical_angle": "eye_level", "horizontal_angle": "frontal", "power_relation": "equality",
                    "involvement": "high", "coding_orientation": "naturalistic", "modality_score": 0.62,
                    "faces": [{"face_id": 0, "face_bbox": [0.2, 0.1, 0.3, 0.25], "gaze_type": "demand",
                               "social_distance": "personal", "shot_type": "medium_close", "pan_angle": 3.2,
                               "tilt_angle": -1.0, "emotions": {"happiness": 0.8}}],
                    "modality_profile": {k: 0.5 for k in ("colour_saturation", "colour_differentiation",
                                                          "colour_modulation", "contextualization",
                                                          "representation", "depth", "illumination",
                                                          "brightness")},
                    "interpretation": "The image establishes contact.", "interpretation_language": "en"},
    "compositional": {"composition_type": "polarized", "polarization_axes": ["given_new"], "has_triptych": False,
                      "dominant_structure": "given_new",
                      "zones": [{"zone_id": "0_0", "position_label": "top-left", "semiotic_label": "Given / Ideal",
                                 "mean_saliency": 0.3, "visual_weight": 0.4, "information_value_score": 0.5}],
                      "color_palette": [{"hex": "#ff0000", "rgb": [255, 0, 0], "proportion": 1.0,
                                         "zone_association": "global"}],
                      "framing": {"disconnection_score": 0.4, "connection_score": 0.6},
                      "reading_path": {"path_shape": "z_pattern", "is_linear": False, "waypoints": []},
                      "colour_profile": {"value": 0.5, "saturation": 0.3, "purity": 0.6, "modulation": 0.2,
                                         "differentiation": 0.7, "hue": 0.4, "luminosity": 0.1},
                      "materiality": {"technology": "recording", "confidence": "low",
                                      "cues": ["few distinct colours"], "cue_keys": [{"key": "few_colours"}]},
                      "verbal_text": {"available": True, "has_text": True, "text_share": 0.12,
                                      "blocks": [{"text": "SALE", "bbox": [0.1, 0.1, 0.3, 0.2]}],
                                      "ideal_real": "image_ideal_text_real", "given_new": "none",
                                      "framing": "integrated", "salience": "text"}},
    "analyst_review": {"changed": [{"field": "txt.status", "value": "equal_complementary"},
                                   {"field": "txt.suggested_by", "value": "local_llm"}],
                       "confirmed": ["comp.structure"]},
}
IMAGE_ID = "12345678-1234-1234-1234-123456789abc"


def _report_text(fmt: str, lang: str, tmp_path: Path, monkeypatch) -> str:
    from core import report_generator as rg
    from core.report_figures import build_figures
    results = asyncio.run(rg._texts_in(RESULTS, lang))
    figs = build_figures(None, results, lang)
    out = tmp_path / f"r.{fmt}"
    if fmt == "pdf":  # uncompressed, so the text can be searched
        import reportlab.rl_config
        monkeypatch.setattr(reportlab.rl_config, "pageCompression", 0)
    {"pdf": rg._build_pdf, "docx": rg._build_docx, "html": rg._build_html}[fmt](IMAGE_ID, results, out, figs, lang)
    if fmt == "html":
        import html
        return html.unescape(re.sub(r"<[^>]+>", " ", out.read_text(encoding="utf-8")))
    if fmt == "docx":
        import docx
        d = docx.Document(str(out))
        return "\n".join([p.text for p in d.paragraphs]
                         + [c.text for t in d.tables for r in t.rows for c in r.cells])
    assert out.read_bytes().startswith(b"%PDF")
    import zlib
    raw = out.read_bytes()
    # Text of the PDF's content streams, enough to look for phrases.
    chunks = re.findall(rb"stream\r?\n(.*?)\r?\nendstream", raw, re.S)
    text = b""
    for c in chunks:
        try:
            text += zlib.decompress(c)
        except zlib.error:
            text += c
    return text.decode("latin-1")


@pytest.mark.parametrize("fmt", ["pdf", "docx", "html"])
@pytest.mark.parametrize("lang", OTHER)
def test_reports_in_each_language(monkeypatch, tmp_path, fmt, lang):
    monkeypatch.setattr(settings, "edition", "3rd")
    monkeypatch.setattr(settings, "interpretation_llm", "rules")
    monkeypatch.setattr(settings, "local_llm_url", "")
    text = _report_text(fmt, lang, tmp_path, monkeypatch)
    if fmt == "pdf":
        assert {"it": "Analisi interactive", "fr": "Analyse interactive", "es": "lisis interactive"}[lang] in text
        assert "Interactive Analysis" not in text and "Analyst review" not in text
        return
    _no_leftovers(text)
    for phrase in ENGLISH_PHRASES + ("Yes", "Most salient element", "the picture",
                                     "few distinct colours", "The image establishes"):
        assert phrase not in text, (lang, fmt, phrase)
    assert tr("rep.s2", lang) in text and tr("rep.review", lang) in text
    assert term("given_new", lang) in text                   # a value shown as the book's term
    assert tr("cue.few_colours", lang) in text               # cues rewritten from their codes
    assert tr("rv.equal_complementary", lang) in text
    assert num(0.62, 2, lang) in text
    # The English interpretation was written again in the report's language.
    assert generate_local_interpretation("interactive", RESULTS["interactive"], lang)[:30] in text
    # Already in Italian: kept in an Italian report, written again in the others.
    assert ("Testo." in text) == (lang == "it")
    if fmt == "html":
        assert f'lang="{lang}"' in _raw_html(tmp_path)


def _raw_html(tmp_path: Path) -> str:
    return (tmp_path / "r.html").read_text(encoding="utf-8")


def test_english_report_unchanged_labels(tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "interpretation_llm", "rules")
    text = _report_text("html", "en", tmp_path, monkeypatch)
    assert "2. Representational Analysis" in text and "Analyst review" in text
    assert "Status: equal, complementary." in text


def test_captions_and_figure_labels(monkeypatch):
    from core.report_figures import build_figures, captions
    assert captions("it")["interactive"].startswith("Volti")
    figs = build_figures(None, RESULTS, "fr")
    assert figs["interactive_diagram"][:4] == b"\x89PNG"


# --- API ---------------------------------------------------------------------------------

@pytest.fixture(scope="module")
def client():
    from fastapi.testclient import TestClient
    from main import app
    return TestClient(app)


def test_settings_accept_language(client, monkeypatch):
    monkeypatch.setattr(settings, "language", "en")
    r = client.post("/api/settings/keys", json={"language": "fr"})
    assert r.status_code == 200 and r.json()["language"] == "fr" and settings.language == "fr"
    assert client.post("/api/settings/keys", json={}).json()["language"] == "fr"
    assert client.post("/api/settings/keys", json={"language": "de"}).status_code == 422


def test_interpret_honours_language(client, monkeypatch):
    monkeypatch.setattr(settings, "language", "en")
    monkeypatch.setattr(settings, "interpretation_llm", "rules")
    body = {"analysis_type": "compositional", "data": DATA["compositional"]}
    r = client.post("/api/interpret", json={**body, "language": "it"})
    assert r.status_code == 200
    assert r.json()["language"] == "it" and r.json()["interpretation"].startswith("La composizione")
    r = client.post("/api/interpret", json=body)
    assert r.json()["language"] == "en" and r.json()["interpretation"].startswith("The composition")
    monkeypatch.setattr(settings, "language", "es")
    assert client.post("/api/interpret", json=body).json()["interpretation"].startswith("La composición")


def test_report_endpoint_honours_language(client, monkeypatch):
    monkeypatch.setattr(settings, "interpretation_llm", "rules")
    r = client.post("/api/report", json={"image_id": IMAGE_ID, "analysis_results": RESULTS,
                                         "format": "html", "language": "es"})
    assert r.status_code == 200 and 'lang="es"' in r.text and "Revisión del analista" in r.text


def test_user_errors_are_translated(client, monkeypatch):
    monkeypatch.setattr(settings, "language", "it")
    r = client.post("/api/upload", files={"file": ("x.png", b"not an image", "image/png")})
    assert r.status_code == 415 and r.json()["detail"] == "Il file non è un’immagine leggibile"


def test_results_carry_interpretation_language():
    from api.models.compositional import CompositionalResult
    from api.models.interactive import InteractiveResult
    from api.models.representational import RepresentationalResult
    for model in (RepresentationalResult, InteractiveResult, CompositionalResult):
        assert model.model_fields["interpretation_language"].default == "en"


def test_analysis_sets_interpretation_language(client, monkeypatch):
    import cv2
    import numpy as np
    monkeypatch.setattr(settings, "interpretation_llm", "rules")
    monkeypatch.setattr(settings, "language", "fr")
    img = np.full((120, 160, 3), 200, np.uint8)
    cv2.rectangle(img, (40, 30), (120, 90), (30, 60, 200), -1)
    ok, buf = cv2.imencode(".png", img)
    up = client.post("/api/upload", files={"file": ("t.png", buf.tobytes(), "image/png")}).json()
    with client:
        import time
        deadline = time.time() + 120
        while time.time() < deadline and not client.get("/health").json()["models_ready"]:
            time.sleep(0.2)
        r = client.post("/api/analyse/compositional", json={"image_id": up["image_id"]})
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["interpretation_language"] == "fr" and data["interpretation"].startswith("La composition")
    assert json.dumps(data["materiality"]["cue_keys"])  # codes alongside the phrases
