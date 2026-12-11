"""Which edition of Reading Images the app follows: citations and terms.

The 3rd edition (2021) renames some categories of the 2nd (2006): modality
becomes "validity", the polarized (non-centred) composition becomes
"oppositional", the verbal process becomes a "speech" process. Data keys stay
the same; only the words shown to the reader change.
"""
import re

from config import settings

YEAR = {"2nd": "2006", "3rd": "2021"}

_REFERENCE = {
    "2nd": "Kress, G., & van Leeuwen, T. (2006). Reading Images: The Grammar of "
           "Visual Design (2nd ed.). Routledge.",
    "3rd": "Kress, G., & van Leeuwen, T. (2021). Reading Images: The Grammar of "
           "Visual Design (3rd ed.). Routledge.",
}

# 2nd-edition wording -> 3rd-edition wording, applied to prose only.
_RENAMES_3RD = [
    (r"\bmodality\b", "validity"),
    (r"\bModality\b", "Validity"),
    (r"\bpolarized\b", "oppositional"),
    (r"\bPolarized\b", "Oppositional"),
    (r"\bPolarization axes\b", "Axes"),
    (r"\bverbal process\b", "speech process"),
]


def current() -> str:
    return settings.edition if settings.edition in YEAR else "3rd"


def reference(edition: str | None = None) -> str:
    return _REFERENCE[edition or current()]


def localise(text: str, edition: str | None = None) -> str:
    """Rewrite citations and terms of 2nd-edition prose for the chosen edition."""
    ed = edition or current()
    text = text.replace("Kress & van Leeuwen, 2006", f"Kress & van Leeuwen, {YEAR[ed]}")
    if ed == "3rd":
        for pattern, repl in _RENAMES_3RD:
            text = re.sub(pattern, repl, text)
    return text


def prompt_note(edition: str | None = None) -> str:
    """Tell a language model which edition's terms to use."""
    if (edition or current()) == "3rd":
        return ("Use the terminology of the 3rd edition (2021): 'validity' rather than "
                "'modality', 'oppositional' rather than 'polarized' composition, "
                "'speech process' rather than 'verbal process'.")
    return "Use the terminology of the 2nd edition (2006)."
