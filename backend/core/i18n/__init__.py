"""Languages of the texts the backend writes for people: en, it, fr, es.

Codes in results never change; only words shown to people do. Strings live
in one catalog per language (en.py, it.py, fr.py, es.py: MESSAGES), the
book's terms in terms.py (mirror of frontend/src/i18n/terms.ts).

- tr(key, lang, **params): a message, `{name}` placeholders filled.
- trn(key, n, lang, **params): plural forms `<key>.one` / `<key>.other`;
  `{n}` is filled with the number in the language's format.
- term(code, lang, edition): a book term in the language and the edition's
  wording (3rd ed.: validity, oppositional, speech).
- num / pct / date_time: numbers and dates in the language's format.

A missing key falls back to English, then to the key itself, so a gap shows
up as English text rather than an error (tests check the catalogs match).
"""

from __future__ import annotations

from datetime import datetime
from typing import Literal

from config import settings

from . import en, es, fr, it
from .terms import BACKEND_TERMS, TERMS

Lang = Literal["en", "it", "fr", "es"]
LANGS: tuple[str, ...] = ("en", "it", "fr", "es")
LANGUAGE_NAMES = {"en": "English", "it": "Italian", "fr": "French", "es": "Spanish"}

MESSAGES: dict[str, dict[str, str]] = {
    "en": en.MESSAGES, "it": it.MESSAGES, "fr": fr.MESSAGES, "es": es.MESSAGES,
}
_COL = {"en": 0, "it": 1, "fr": 2, "es": 3}


def current() -> str:
    """The language chosen in Settings (English when unset or unknown)."""
    lang = getattr(settings, "language", "en")
    return lang if lang in LANGS else "en"


def resolve(lang: str | None) -> str:
    """A request's language, or the current one when it gives none."""
    return lang if lang in LANGS else current()


def tr(key: str, lang: str | None = None, **params) -> str:
    lang = resolve(lang)
    text = MESSAGES[lang].get(key)
    if text is None:
        text = MESSAGES["en"].get(key, key)
    return text.format(**params) if params else text


def tr_ed(key: str, lang: str | None = None, edition: str | None = None, **params) -> str:
    """A message in the edition's wording: `<key>@3rd` when the 3rd edition has one."""
    from core.edition import current as current_edition
    lang = resolve(lang)
    if (edition or current_edition()) == "3rd" and (
            f"{key}@3rd" in MESSAGES[lang] or f"{key}@3rd" in MESSAGES["en"]):
        key = f"{key}@3rd"
    return tr(key, lang, **params)


def trn(key: str, n: int, lang: str | None = None, **params) -> str:
    """Plural message: French treats 0 and 1 as singular, the others only 1."""
    lang = resolve(lang)
    one = n in (0, 1) if lang == "fr" else n == 1
    return tr(f"{key}.{'one' if one else 'other'}", lang, n=num(n, 0, lang), **params)


def has_term(code: str) -> bool:
    return code in TERMS or code in BACKEND_TERMS


# Owner's decision (13/12/2026): methodological terms stay in English in every
# language, as researchers cite them; only these plain-language codes (and the
# detector's object names, object_name) follow the language. Same rule as
# bookTerm in frontend/src/i18n/terms.ts.
LOCALISED = {"linear_lr", "linear_rl", "linear_tb"}


def term(code: str, lang: str | None = None, edition: str | None = None) -> str:
    """A book term in the edition's wording (English, see LOCALISED); unknown codes are spelled out."""
    from core.edition import current as current_edition
    lang = resolve(lang)
    ed = edition or current_edition()
    row = (ed == "3rd" and TERMS.get(f"{code}@3rd")) or TERMS.get(code) or BACKEND_TERMS.get(code)
    if not row:
        return str(code).replace("_", " ")
    return row[_COL[lang]] if code in LOCALISED else row[0]


def object_name(label: str, lang: str | None = None) -> str:
    """A participant label: detector (COCO) classes are translated, an analyst's own label is kept."""
    row = TERMS.get(f"obj:{label}")
    return row[_COL[resolve(lang)]] if row else label


def cap(text: str) -> str:
    """First letter upper-case (labels in tables)."""
    return text[:1].upper() + text[1:]


def num(x: float | int | None, digits: int = 2, lang: str | None = None) -> str:
    """A number for people: decimal comma in Italian, French and Spanish."""
    if x is None:
        return tr("rep.na", lang)
    lang = resolve(lang)
    s = f"{x:.{digits}f}"
    return s if lang == "en" else s.replace(".", ",")


def pct(fraction: float, digits: int = 0, lang: str | None = None) -> str:
    """A share as a percentage, with the language's spacing (12% / 12 %)."""
    lang = resolve(lang)
    value = num(round(fraction * 100, digits) if digits else round(fraction * 100), digits, lang)
    return f"{value}%" if lang in ("en", "it") else f"{value}\u00a0%"


def date_time(dt: datetime, lang: str | None = None) -> str:
    """Report timestamp: ISO in English (as before), day/month/year elsewhere."""
    lang = resolve(lang)
    if lang == "en":
        return dt.strftime("%Y-%m-%d %H:%M UTC")
    return dt.strftime("%d/%m/%Y %H:%M UTC")
