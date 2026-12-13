"""Image-text relations: a model's suggestion, for the analyst to confirm.

Not in Reading Images, which has no taxonomy of image-text relations. Two
closed sets come from later work, one from the book:

- Status and logico-semantic relation: Martinec & Salway, "A system for
  image-text relations in new (and old) media", Visual Communication 4(3),
  2005. Status: equal (independent, complementary) or unequal (the image
  subordinate to the text, or the text to the image). Logico-semantic:
  elaboration (exposition, exemplification), extension, enhancement (time,
  place, reason/purpose) and projection (locution, idea).
- Anchorage and relay (Barthes), discussed in the book: 2nd ed. p.18,
  3rd ed. pp.20-21.

No rule gives these: the app proposes nothing unless a language model is
available (local model or the user's cloud key). The model must answer with
JSON from the closed sets; anything else is rejected.
"""

from __future__ import annotations

import json
import re

STATUS = ("equal_independent", "equal_complementary", "image_subordinate", "text_subordinate")
LOGIC = ("exposition", "exemplification", "extension", "enhancement_time", "enhancement_place",
         "enhancement_reason", "projection_locution", "projection_idea")
BARTHES = ("anchorage", "relay")

PROMPT = """You are coding the relation between the verbal text and the picture of this image.

Verbal text found in the image (OCR, may contain errors):
{text}
{context}
Answer with ONE JSON object and nothing else:
{{"status": ..., "logic": ..., "barthes": ..., "reason": "one sentence"}}

status (Martinec & Salway 2005), one of:
- "equal_independent": text and picture are equal and do not modify each other
- "equal_complementary": equal, and together they make a larger whole
- "image_subordinate": the picture depends on the text (it relates to only part of it)
- "text_subordinate": the text depends on the picture (it relates to only part of it)

logic (logico-semantic relation, Martinec & Salway 2005), one of:
- "exposition": text and picture say the same thing at the same level of generality
- "exemplification": one is more general and the other an example of it
- "extension": one adds new, related information to the other
- "enhancement_time" / "enhancement_place" / "enhancement_reason": one qualifies the
  other by time, by place, or by reason or purpose
- "projection_locution": the text is speech of someone in the picture (e.g. a speech balloon)
- "projection_idea": the text is a thought of someone in the picture

barthes, one of:
- "anchorage": the text fixes which of the picture's possible meanings is meant
- "relay": text and picture complement each other, each carrying part of the message

Judge the image itself; the OCR text is a cue."""


def build_prompt(text: str, image_description: str = "", language: str | None = None) -> str:
    """The prompt; for a language other than English the "reason" is asked in it,
    while keys and values stay the English codes above."""
    from core.i18n import LANGUAGE_NAMES, resolve
    context = f"\nContext given by the analyst: {image_description}\n" if image_description else ""
    prompt = PROMPT.format(text=text.strip()[:1500] or "(none found)", context=context)
    lang = resolve(language)
    if lang != "en":
        name = LANGUAGE_NAMES[lang]
        prompt += (f"\n\nWrite the \"reason\" sentence in {name}. Keep the JSON keys and the values of "
                   "status, logic and barthes exactly as listed above (English codes).")
    return prompt


def parse_answer(answer: str) -> dict:
    """The first JSON object in the answer, checked against the closed sets.

    Raises ValueError when there is no object or a value is outside its set.
    """
    cleaned = re.sub(r"```(?:json)?", "", answer)
    match = re.search(r"\{.*\}", cleaned, re.S)
    if not match:
        raise ValueError("no JSON object in the model's answer")
    data = json.loads(match.group(0))
    out = {}
    for key, allowed in (("status", STATUS), ("logic", LOGIC), ("barthes", BARTHES)):
        value = str(data.get(key, "")).strip().lower()
        if value not in allowed:
            raise ValueError(f"{key}={value!r} is not one of the allowed values")
        out[key] = value
    out["reason"] = str(data.get("reason", "")).strip()[:400]
    return out
