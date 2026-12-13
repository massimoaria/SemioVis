"""PDF / DOCX / HTML report generation for SemioVis.

Generates structured semiotic analysis reports following the framework of
Kress, G., & van Leeuwen, T. (2006). Reading Images: The Grammar of Visual
Design (2nd ed.). Routledge.
"""

import base64
import html
import io
import logging
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm, mm
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    Image,
    NextPageTemplate,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

logger = logging.getLogger(__name__)

from config import settings
from fastapi.concurrency import run_in_threadpool

from core.edition import current as current_edition, localise, reference
from core.i18n import (MESSAGES, cap, date_time, has_term, num, object_name, pct, resolve, term, tr, tr_ed,
                       trn)
from core.image_utils import load_image
from core.report_figures import build_figures, captions

REPORT_DIR = settings.report_dir

# ---------------------------------------------------------------------------
# Colour constants
# ---------------------------------------------------------------------------
BRAND_DARK = colors.HexColor("#1a1a2e")
BRAND_PRIMARY = colors.HexColor("#16213e")
BRAND_ACCENT = colors.HexColor("#0f3460")
BRAND_HIGHLIGHT = colors.HexColor("#e94560")
TABLE_HEADER_BG = colors.HexColor("#16213e")
TABLE_HEADER_FG = colors.white
TABLE_ALT_ROW = colors.HexColor("#f0f4f8")
SECTION_LINE_COLOR = colors.HexColor("#0f3460")

# ---------------------------------------------------------------------------
# Styles
# ---------------------------------------------------------------------------

def _build_styles() -> dict[str, ParagraphStyle]:
    """Build the paragraph styles used throughout the report."""
    base = getSampleStyleSheet()
    styles: dict[str, ParagraphStyle] = {}

    styles["title"] = ParagraphStyle(
        "ReportTitle",
        parent=base["Title"],
        fontSize=26,
        leading=32,
        alignment=TA_CENTER,
        textColor=BRAND_DARK,
        spaceAfter=6 * mm,
    )
    styles["subtitle"] = ParagraphStyle(
        "ReportSubtitle",
        parent=base["Normal"],
        fontSize=12,
        leading=16,
        alignment=TA_CENTER,
        textColor=colors.grey,
        spaceAfter=20 * mm,
    )
    styles["heading1"] = ParagraphStyle(
        "SectionHeading",
        parent=base["Heading1"],
        fontSize=18,
        leading=22,
        textColor=BRAND_DARK,
        spaceBefore=12 * mm,
        spaceAfter=4 * mm,
        borderWidth=0,
    )
    styles["heading2"] = ParagraphStyle(
        "SubHeading",
        parent=base["Heading2"],
        fontSize=14,
        leading=18,
        textColor=BRAND_ACCENT,
        spaceBefore=6 * mm,
        spaceAfter=3 * mm,
    )
    styles["body"] = ParagraphStyle(
        "BodyText",
        parent=base["Normal"],
        fontSize=10,
        leading=14,
        alignment=TA_JUSTIFY,
        spaceAfter=3 * mm,
    )
    styles["body_small"] = ParagraphStyle(
        "BodySmall",
        parent=base["Normal"],
        fontSize=9,
        leading=12,
        alignment=TA_LEFT,
        spaceAfter=2 * mm,
        textColor=colors.HexColor("#444444"),
    )
    styles["label"] = ParagraphStyle(
        "Label",
        parent=base["Normal"],
        fontSize=9,
        leading=11,
        textColor=colors.HexColor("#666666"),
    )
    styles["cell"] = ParagraphStyle(
        "CellText",
        parent=base["Normal"],
        fontSize=8,
        leading=10,
        alignment=TA_LEFT,
    )
    styles["cell_header"] = ParagraphStyle(
        "CellHeader",
        parent=base["Normal"],
        fontSize=8,
        leading=10,
        alignment=TA_LEFT,
        textColor=TABLE_HEADER_FG,
        fontName="Helvetica-Bold",
    )
    styles["interpretation"] = ParagraphStyle(
        "Interpretation",
        parent=base["Normal"],
        fontSize=10,
        leading=14,
        alignment=TA_JUSTIFY,
        leftIndent=8 * mm,
        rightIndent=8 * mm,
        spaceBefore=3 * mm,
        spaceAfter=4 * mm,
        backColor=colors.HexColor("#f8f9fa"),
        borderPadding=6,
    )
    styles["reference"] = ParagraphStyle(
        "Reference",
        parent=base["Normal"],
        fontSize=10,
        leading=14,
        alignment=TA_LEFT,
        leftIndent=12 * mm,
        spaceBefore=2 * mm,
    )
    styles["footer"] = ParagraphStyle(
        "Footer",
        parent=base["Normal"],
        fontSize=8,
        leading=10,
        alignment=TA_CENTER,
        textColor=colors.grey,
    )
    return styles


# ---------------------------------------------------------------------------
# Helper utilities
# ---------------------------------------------------------------------------

def _safe_get(data: dict | None, *keys: str, default: Any = "") -> Any:
    """Safely traverse nested dicts."""
    current = data or {}
    for k in keys:
        if isinstance(current, dict):
            current = current.get(k, default)
        else:
            return default
    return current


def _section_separator() -> Table:
    """Return a thin horizontal line as a section separator."""
    t = Table([[""]], colWidths=[16 * cm])
    t.setStyle(TableStyle([
        ("LINEBELOW", (0, 0), (-1, -1), 1, SECTION_LINE_COLOR),
    ]))
    return t


def _make_table(
    headers: list[str],
    rows: list[list[str]],
    col_widths: list[float] | None = None,
    styles_dict: dict | None = None,
) -> Table:
    """Create a styled table with header row and alternating row colours."""
    s = styles_dict or _build_styles()
    header_cells = [Paragraph(h, s["cell_header"]) for h in headers]
    body_rows = [
        [Paragraph(str(cell), s["cell"]) for cell in row] for row in rows
    ]
    data = [header_cells] + body_rows
    t = Table(data, colWidths=col_widths, repeatRows=1)

    style_commands: list[tuple] = [
        ("BACKGROUND", (0, 0), (-1, 0), TABLE_HEADER_BG),
        ("TEXTCOLOR", (0, 0), (-1, 0), TABLE_HEADER_FG),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 8),
        ("BOTTOMPADDING", (0, 0), (-1, 0), 6),
        ("TOPPADDING", (0, 0), (-1, 0), 6),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cccccc")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ]
    # Alternating row colours
    for i in range(1, len(data)):
        if i % 2 == 0:
            style_commands.append(("BACKGROUND", (0, i), (-1, i), TABLE_ALT_ROW))

    t.setStyle(TableStyle(style_commands))
    return t


def _thumbnail_image(base64_str: str | None, max_width: float = 8 * cm) -> Image | None:
    """Convert a base64-encoded image string to a reportlab Image flowable."""
    if not base64_str:
        return None
    try:
        img_data = base64.b64decode(base64_str)
        buf = io.BytesIO(img_data)
        img = Image(buf)
        # Scale to fit within max_width while keeping aspect ratio
        aspect = img.imageHeight / img.imageWidth if img.imageWidth else 1
        img.drawWidth = max_width
        img.drawHeight = max_width * aspect
        # Cap the height
        max_height = 10 * cm
        if img.drawHeight > max_height:
            img.drawHeight = max_height
            img.drawWidth = max_height / aspect
        img.hAlign = "CENTER"
        return img
    except Exception as exc:
        logger.warning("Failed to decode thumbnail for report: %s", exc)
        return None


def _colour_swatch_table(
    palette: list[dict], styles_dict: dict, w: "Words"
) -> Table | None:
    """Build a small table showing colour swatches from the palette."""
    if not palette:
        return None

    header = [w("rep.col.colour"), w("rep.col.hex"), w("rep.col.proportion"), w("rep.col.zone")]
    rows: list[list[Any]] = []
    for swatch in palette[:8]:
        hex_val = swatch.get("hex", "#000000")
        proportion = swatch.get("proportion", 0)
        zone = swatch.get("zone_association", "")
        # A small coloured rectangle represented as a tiny table cell
        rows.append([hex_val, hex_val, pct(proportion, 1, w.lang),
                     zone if w.en else w.msg_or_code("pos", zone)])

    data = [[Paragraph(h, styles_dict["cell_header"]) for h in header]]
    for row in rows:
        data.append([Paragraph(str(c), styles_dict["cell"]) for c in row])

    t = Table(data, colWidths=[3 * cm, 3 * cm, 3 * cm, 5 * cm], repeatRows=1)

    style_commands: list[tuple] = [
        ("BACKGROUND", (0, 0), (-1, 0), TABLE_HEADER_BG),
        ("TEXTCOLOR", (0, 0), (-1, 0), TABLE_HEADER_FG),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cccccc")),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
    ]
    # Colour the first column cells with the actual swatch colour
    for i, swatch in enumerate(palette[:8], start=1):
        hex_val = swatch.get("hex", "#000000")
        try:
            bg = colors.HexColor(hex_val)
            style_commands.append(("BACKGROUND", (0, i), (0, i), bg))
            # Use white text if background is dark
            r, g, b = bg.red, bg.green, bg.blue
            luminance = 0.299 * r + 0.587 * g + 0.114 * b
            fg = colors.white if luminance < 0.5 else colors.black
            style_commands.append(("TEXTCOLOR", (0, i), (0, i), fg))
        except Exception:
            pass

    for i in range(1, len(data)):
        if i % 2 == 0:
            style_commands.append(("BACKGROUND", (1, i), (-1, i), TABLE_ALT_ROW))

    t.setStyle(TableStyle(style_commands))
    return t


# ---------------------------------------------------------------------------
# PDF page decorators
# ---------------------------------------------------------------------------

def _title_page_decorator(canvas, doc):
    """Draw the title page background and footer."""
    canvas.saveState()
    # Top accent bar
    canvas.setFillColor(BRAND_DARK)
    canvas.rect(0, A4[1] - 2.5 * cm, A4[0], 2.5 * cm, fill=True, stroke=False)
    # Bottom accent bar
    canvas.setFillColor(BRAND_HIGHLIGHT)
    canvas.rect(0, 0, A4[0], 4 * mm, fill=True, stroke=False)
    canvas.restoreState()


def _body_page_decorator(canvas, doc, w: "Words"):
    """Draw header line and page number on body pages."""
    canvas.saveState()
    # Header line
    canvas.setStrokeColor(BRAND_ACCENT)
    canvas.setLineWidth(0.5)
    canvas.line(2 * cm, A4[1] - 1.5 * cm, A4[0] - 2 * cm, A4[1] - 1.5 * cm)
    # Header text
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.grey)
    canvas.drawString(2 * cm, A4[1] - 1.3 * cm, w("rep.header"))
    # Page number
    canvas.drawRightString(
        A4[0] - 2 * cm, 1.2 * cm, w("rep.page", n=doc.page)
    )
    # Bottom accent line
    canvas.setStrokeColor(BRAND_HIGHLIGHT)
    canvas.setLineWidth(1)
    canvas.line(2 * cm, 1 * cm, A4[0] - 2 * cm, 1 * cm)
    canvas.restoreState()


# ---------------------------------------------------------------------------
# PDF builder
# ---------------------------------------------------------------------------

def _escape_tree(value: Any) -> Any:
    """Recursively XML-escape every string in a results structure.

    reportlab's Paragraph parses its text as markup, so untrusted strings
    (LLM output, user descriptions, labels) must be escaped before they are
    interpolated, or a stray '<' or '&' aborts the build.
    """
    if isinstance(value, str):
        return html.escape(value, quote=False)
    if isinstance(value, dict):
        return {k: _escape_tree(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return type(value)(_escape_tree(v) for v in value)
    return value


# ---------------------------------------------------------------------------
# Words in the report's language. Codes in the results stay as they are;
# only the words shown change. English shows the codes themselves (as
# before); other languages show the book's terms (core/i18n/terms.py).
# ---------------------------------------------------------------------------

class Words:
    """Labels, values and numbers in one language, for one report."""

    def __init__(self, lang: str | None = None):
        self.lang = resolve(lang)
        self.en = self.lang == "en"

    @property
    def colon(self) -> str:
        """Colon after a label: French puts a non-breaking space before it."""
        return "\u00a0:" if self.lang == "fr" else ":"

    def __call__(self, key: str, **params) -> str:
        return tr(key, self.lang, **params)

    def ed(self, key: str, **params) -> str:
        return tr_ed(key, self.lang, **params)

    def num(self, value: Any, precision: int = 2) -> str:
        """Numbers in the language's format; other values as text."""
        if value is None:
            return self("rep.na")
        if isinstance(value, float):
            return num(value, precision, self.lang)
        return str(value)

    def v(self, code: Any, term_code: str | None = None) -> str:
        """A coded value: the code in English, the book's term elsewhere."""
        if code is None or code == "":
            return self("rep.na")
        code = str(code)
        if self.en:
            return code.replace("_", " ")
        key = term_code or code
        return term(key, self.lang) if has_term(key) else code.replace("_", " ")

    def msg_or_code(self, prefix: str, code: Any) -> str:
        """A value with its own message (directions, positions, emotions)."""
        if code is None or code == "":
            return self("rep.na")
        key = f"{prefix}.{code}"
        return self(key) if key in MESSAGES[self.lang] else str(code).replace("_", " ")

    def labels(self, label: str) -> str:
        """Semiotic zone labels like "Given / Ideal"."""
        if self.en or not label:
            return label
        return " / ".join(term(p, self.lang) if has_term(p) else p for p in label.split(" / "))

    def comp_type(self, code: Any) -> str:
        if self.en:
            return localise(str(code if code is not None else self("rep.na")))
        return self.v(code)

    def modality(self) -> str:
        """The word for modality (validity in the 3rd edition), as a label's head."""
        return localise("Modality") if self.en else term("modality", self.lang)

    def yes_no(self, flag: Any) -> str:
        return self("rep.yes") if flag else self("rep.no")

    def level(self, val: float) -> str:
        return self("level.low" if val < 0.33 else "level.medium" if val < 0.66 else "level.high")

    def marker(self, key: str) -> str:
        """The eight modality markers: English labels, or the book's terms."""
        if self.en:
            return self(f"marker.{key}")
        short = key.removeprefix("colour_")
        return cap(term(f"marker:{short}", self.lang))

    def generated(self) -> str:
        return date_time(datetime.now(timezone.utc), self.lang)


MODALITY_MARKERS = ("colour_saturation", "colour_differentiation", "colour_modulation",
                    "contextualization", "representation", "depth", "illumination", "brightness")


# ---------------------------------------------------------------------------
# Analyst review: which labels the analyst changed or confirmed in the app
# ---------------------------------------------------------------------------

def _review_label(field: str, w: Words) -> str:
    if field.startswith("int.face.") and field.endswith(".gaze"):
        return w("rf.gaze_face", n=int(field.split(".")[2]) + 1)
    key = f"rf.{field}"
    return w(key) if key in MESSAGES["en"] else field


def _review_value(field: str, value: str, w: Words) -> str:
    if w.en:
        return value.replace(":", " · ").replace("+", " + ").replace("_", " ")
    if field == "txt.suggested_by":
        return _engine_name(value, w)
    for prefix in ("vv", "rv"):
        if f"{prefix}.{value}" in MESSAGES["en"]:
            return w(f"{prefix}.{value}")
    return " · ".join(" + ".join(w.v(p) for p in part.split("+")) for part in value.split(":"))


def review_rows(results: dict, lang: str | None = None) -> list[list[str]]:
    """Rows (label, value, status) for the analyst's review, changed first."""
    w = Words(lang)
    review = results.get("analyst_review") or {}
    rows = [[_review_label(c.get("field", ""), w), _review_value(c.get("field", ""), str(c.get("value", "")), w), w("rep.changed")]
            for c in review.get("changed") or []]
    changed = {r[0] for r in rows}
    rows += [[_review_label(f, w), w("rep.automatic_label"), w("rep.confirmed")]
             for f in review.get("confirmed") or [] if _review_label(f, w) not in changed]
    return rows


COLOUR_FEATURES = [
    ("value", "dark", "light"),
    ("saturation", "pale", "intense"),
    ("purity", "hybrid", "pure"),
    ("modulation", "flat", "modulated"),
    ("differentiation", "monochrome", "varied"),
    ("hue", "cool", "warm"),
    ("luminosity", "matt", "glowing"),
]


def colour_rows(comp: dict, lang: str | None = None) -> list[list[str]]:
    """The distinctive features of colour as table rows (luminosity: 3rd ed. only)."""
    w = Words(lang)
    prof = (comp or {}).get("colour_profile") or {}
    rows = []
    for key, low, high in COLOUR_FEATURES:
        if key == "luminosity" and current_edition() != "3rd":
            continue
        v = prof.get(key)
        name = w(f"colour.{key}") if w.en else cap(term(f"colour:{key}", w.lang))
        rows.append([name, w("rep.na_lower") if v is None else w.num(float(v), 2),
                     w("rep.scale", low=w(f"pole.{low}"), high=w(f"pole.{high}"))])
    return rows


def materiality_lines(results: dict, lang: str | None = None) -> list[str]:
    """Production technology and surface, as sentences."""
    from core.heuristics.materiality import cue_text
    w = Words(lang)
    m = (results.get("compositional") or {}).get("materiality") or {}
    if not m:
        return []
    changed = {c.get("field"): c.get("value") for c in (results.get("analyst_review") or {}).get("changed", [])}
    tech = m.get("technology", "")
    by = (w("rep.mat.set") if "mat.technology" in changed
          else w("rep.mat.suggested", confidence=w.msg_or_code("conf", m.get("confidence", "low"))))
    out = [w("rep.mat.technology", tech=tech if w.en else w.v(tech), by=by)]
    # Cues as codes are written in the report's language; older results only have the phrases.
    cues = [cue_text(c, w.lang) for c in m["cue_keys"]] if m.get("cue_keys") else m.get("cues")
    if cues and "mat.technology" not in changed:
        out.append(w("rep.mat.cues", cues=("\u00a0; " if w.lang == "fr" else "; ").join(cues)))
    if changed.get("mat.surface"):
        out.append(w("rep.mat.surface", surface=changed["mat.surface"]))
    return out


_ENGINE_NAMES = {"anthropic": "Claude", "openai": "OpenAI", "gemini": "Gemini", "mistral": "Mistral"}
MARTINEC_SALWAY = ("Martinec, R., & Salway, A. (2005). A system for image–text relations in new "
                   "(and old) media. Visual Communication, 4(3), 337–371. https://doi.org/10.1177/1470357205055928")


def _engine_name(engine: str, w: Words) -> str:
    return w("engine.local_llm") if engine == "local_llm" else _ENGINE_NAMES.get(engine, engine)


def verbal_lines(results: dict, lang: str | None = None) -> tuple[list[str], list[str]]:
    """Verbal text in the composition (Ch. 6) and the image–text relation, as sentences:
    (composition lines, relation lines). Empty when no text was found and nothing was coded."""
    w = Words(lang)
    v = (results.get("compositional") or {}).get("verbal_text") or {}
    review = results.get("analyst_review") or {}
    changed = {c.get("field"): c.get("value") for c in review.get("changed") or []}
    confirmed = set(review.get("confirmed") or [])

    def who(field: str) -> str:
        return (w("who.set") if field in changed
                else w("who.confirmed") if field in confirmed else w("who.automatic"))

    def value(code: str, prefix: str) -> str:
        key = f"{prefix}.{code}"
        return w(key) if key in MESSAGES["en"] else code

    comp_lines: list[str] = []
    if v.get("has_text"):
        texts = [b.get("text", "") for b in v.get("blocks") or []]
        quoted = " / ".join(texts)
        if len(quoted) > 300:
            quoted = quoted[:300].rsplit(" ", 1)[0] + " …"
        comp_lines.append(w("rep.v.text_found", blocks=trn("rep.v.blocks", len(texts), w.lang),
                            pct=pct(v.get("text_share", 0), 0, w.lang), quoted=quoted))
        names = (("ideal_real", term("ideal_real", w.lang)), ("given_new", term("given_new", w.lang)),
                 ("framing", w("rep.v.framing_name")), ("salience", w("rep.v.salience_name")))
        for key, name in names:
            val = v.get(key)
            if val and val != "none":
                comp_lines.append(w("rep.v.line", name=name, value=value(val, "vv"), who=who("txt." + key)))
            elif val == "none":
                comp_lines.append(w("rep.v.none", name=name, who=who("txt." + key)))

    rel_lines: list[str] = []
    for field, name in (("txt.status", w("rep.rel.status")), ("txt.logic", w("rep.rel.logic")),
                        ("txt.barthes", w("rep.rel.barthes"))):
        if changed.get(field):
            rel_lines.append(w("rep.rel.line", name=name, value=value(changed[field], "rv")))
    if rel_lines:
        by = changed.get("txt.suggested_by")
        rel_lines.append(w("rep.rel.suggested", engine=_engine_name(by, w)) if by else w("rep.rel.coded"))
    return comp_lines, rel_lines


def _figures_for(image_id: str, results: dict, lang: str | None = None) -> dict:
    """Overlays and diagrams; diagrams only when the image file is gone."""
    try:
        img = load_image(image_id, 1200)
    except (FileNotFoundError, ValueError):
        img = None
    try:
        return build_figures(img, results, lang)
    except Exception as exc:  # a figure must never block the report
        logger.warning("Report figures failed: %s", exc)
        return {}


def _pdf_figure(figs: dict | None, key: str, styles: dict, w: Words, width: float = 15 * cm) -> list:
    data = (figs or {}).get(key)
    if not data:
        return []
    from reportlab.lib.utils import ImageReader
    iw, ih = ImageReader(io.BytesIO(data)).getSize()
    img = Image(io.BytesIO(data), width=width, height=width * ih / iw)
    return [Spacer(1, 2 * mm), img, Paragraph(f"<i>{html.escape(captions(w.lang)[key])}</i>", styles["body"]),
            Spacer(1, 3 * mm)]


def _docx_figure(doc, figs: dict | None, key: str, w: Words, width_cm: float = 15) -> None:
    data = (figs or {}).get(key)
    if not data:
        return
    from docx.shared import Cm
    doc.add_picture(io.BytesIO(data), width=Cm(width_cm))
    cap_par = doc.add_paragraph(captions(w.lang)[key])
    if cap_par.runs:
        cap_par.runs[0].italic = True


def _b64(figs: dict | None, key: str) -> str:
    data = (figs or {}).get(key)
    if not data:
        return ""
    mime = "image/jpeg" if data[:2] == b"\xff\xd8" else "image/png"
    return f"data:{mime};base64,{base64.b64encode(data).decode()}"


def _build_pdf(image_id: str, results: dict, output_path: Path, figs: dict | None = None,
               lang: str | None = None) -> Path:
    """Build a multi-page PDF report using reportlab."""
    w = Words(lang)
    styles = _build_styles()
    results = _escape_tree(results)

    def field(label: str, value: Any) -> Paragraph:
        return Paragraph(f"<b>{html.escape(label)}{w.colon}</b> {value}", styles["body"])

    def esc(text: str) -> str:
        return html.escape(text, quote=False)

    # Configure document with two page templates: title page and body pages
    title_frame = Frame(
        2 * cm, 2 * cm, A4[0] - 4 * cm, A4[1] - 5 * cm,
        id="title_frame",
    )
    body_frame = Frame(
        2 * cm, 2 * cm, A4[0] - 4 * cm, A4[1] - 4 * cm,
        id="body_frame",
    )

    doc = BaseDocTemplate(
        str(output_path),
        pagesize=A4,
        leftMargin=2 * cm,
        rightMargin=2 * cm,
        topMargin=2 * cm,
        bottomMargin=2 * cm,
        title=w("rep.header"),
        author="SemioVis",
        lang=w.lang,
    )
    doc.addPageTemplates([
        PageTemplate(id="title", frames=[title_frame], onPage=_title_page_decorator),
        PageTemplate(id="body", frames=[body_frame], onPage=lambda c, d: _body_page_decorator(c, d, w)),
    ])

    story: list = []

    # ------------------------------------------------------------------
    # 1. Title page
    # ------------------------------------------------------------------
    story.append(Spacer(1, 6 * cm))
    story.append(Paragraph(
        "SemioVis",
        ParagraphStyle("BigTitle", parent=styles["title"], fontSize=36, leading=42),
    ))
    story.append(Paragraph(esc(w("rep.title")), styles["title"]))
    story.append(Spacer(1, 1 * cm))
    story.append(Paragraph(f"{esc(w('rep.image_id'))}{w.colon} {image_id}", styles["subtitle"]))
    story.append(Paragraph(f"{esc(w('rep.generated'))}{w.colon} {w.generated()}", styles["subtitle"]))

    # Thumbnail on title page
    thumbnail_b64 = results.get("thumbnail_base64")
    thumb = _thumbnail_image(thumbnail_b64, max_width=7 * cm)
    if thumb:
        story.append(Spacer(1, 1 * cm))
        story.append(thumb)

    story.append(NextPageTemplate("body"))
    story.append(PageBreak())

    # ------------------------------------------------------------------
    # 2. Image metadata
    # ------------------------------------------------------------------
    story.append(Paragraph(esc(w("rep.s1")), styles["heading1"]))
    story.append(_section_separator())

    meta = results.get("image_meta") or {}
    meta_items = [
        (w("rep.image_id"), image_id),
        (w("rep.width"), _safe_get(meta, "width", default=w("rep.na"))),
        (w("rep.height"), _safe_get(meta, "height", default=w("rep.na"))),
        (w("rep.format"), _safe_get(meta, "format", default=w("rep.na"))),
    ]
    for label, value in meta_items:
        story.append(field(label, value))

    # Thumbnail in metadata section
    if thumb:
        story.append(Spacer(1, 4 * mm))
        thumb2 = _thumbnail_image(thumbnail_b64, max_width=10 * cm)
        if thumb2:
            story.append(thumb2)
        story.append(Spacer(1, 4 * mm))

    # ------------------------------------------------------------------
    # 3. Representational Analysis
    # ------------------------------------------------------------------
    rep = results.get("representational") or {}
    story.append(Paragraph(esc(w("rep.s2")), styles["heading1"]))
    story.append(_section_separator())

    subtype = _safe_get(rep, "narrative_subtype") or _safe_get(rep, "conceptual_subtype") or None
    story.append(field(w("rep.structure_type"), w.v(_safe_get(rep, "structure_type", default=None))))
    story.append(field(w("rep.subtype"), w.v(subtype)))
    story.append(field(w("rep.vector_count"), _safe_get(rep, "vector_count", default=0)))
    story.append(field(w("rep.dominant_direction"),
                       w.msg_or_code("dir", _safe_get(rep, "dominant_direction", default=None))))

    # Participants table
    participants = _safe_get(rep, "participants", default=[])
    if participants:
        story.append(Paragraph(esc(w("rep.participants")), styles["heading2"]))
        p_headers = [w("rep.col.label"), w("rep.col.confidence"), w("rep.col.human"),
                     w("rep.col.animal"), w("rep.col.bbox")]
        p_rows = []
        for p in participants:
            bbox = p.get("bbox", [])
            bbox_str = (", " if w.en else "; ").join(w.num(v, 3) for v in bbox) if bbox else w("rep.na")
            p_rows.append([
                object_name(p.get("label", ""), w.lang),
                w.num(p.get("confidence", 0)),
                w.yes_no(p.get("is_human")),
                w.yes_no(p.get("is_animal")),
                bbox_str,
            ])
        story.append(_make_table(
            _escape_tree(p_headers), p_rows,
            col_widths=[3.5 * cm, 2.5 * cm, 2 * cm, 2 * cm, 4 * cm],
            styles_dict=styles,
        ))
        story.append(Spacer(1, 3 * mm))

    story.extend(_pdf_figure(figs, "representational", styles, w))

    # Interpretation
    interp_text = _safe_get(rep, "interpretation", default="")
    if interp_text:
        story.append(Paragraph(esc(w("rep.interpretation")), styles["heading2"]))
        story.append(Paragraph(interp_text, styles["interpretation"]))

    # ------------------------------------------------------------------
    # 4. Interactive Analysis
    # ------------------------------------------------------------------
    inter = results.get("interactive") or {}
    story.append(Paragraph(esc(w("rep.s3")), styles["heading1"]))
    story.append(_section_separator())

    story.append(field(w("rep.vertical_angle"), w.v(_safe_get(inter, "vertical_angle", default=None))))
    story.append(field(w("rep.horizontal_angle"), w.v(_safe_get(inter, "horizontal_angle", default=None))))
    story.append(field(w("rep.power_relation"), w.v(_safe_get(inter, "power_relation", default=None))))
    involvement = _safe_get(inter, "involvement", default=None)
    story.append(field(w("rep.involvement"), w.v(involvement, f"involvement:{involvement}")))
    story.append(field(w("rep.coding_orientation"), w.v(_safe_get(inter, "coding_orientation", default=None))))
    story.append(field(w("rep.modality_score", modality=w.modality()),
                       w.num(_safe_get(inter, "modality_score", default=None))))

    vp = _safe_get(inter, "vanishing_point", default=None)
    if vp and isinstance(vp, (list, tuple)) and len(vp) == 2:
        sep = ", " if w.en else "; "
        story.append(field(w("rep.vanishing_point"), f"({w.num(vp[0])}{sep}{w.num(vp[1])})"))

    # Faces table
    faces = _safe_get(inter, "faces", default=[])
    if faces:
        story.append(Paragraph(esc(w("rep.face_analysis")), styles["heading2"]))
        f_headers = [w("rep.col.id"), w("rep.col.gaze"), w("rep.col.distance"), w("rep.col.shot"),
                     w("rep.col.pan"), w("rep.col.tilt"), w("rep.col.top_emotion")]
        f_rows = []
        for face in faces:
            emotions = face.get("emotions", {})
            top_emotion = max(emotions, key=emotions.get) if emotions else None
            top_score = w.num(emotions.get(top_emotion, 0)) if emotions else ""
            f_rows.append([
                str(face.get("face_id", "")),
                w.v(face.get("gaze_type", "")) if face.get("gaze_type") else "",
                w.v(face.get("social_distance")) if face.get("social_distance") else "",
                w.v(face.get("shot_type")) if face.get("shot_type") else "",
                w.num(face.get("pan_angle", 0), 1) + "°",
                w.num(face.get("tilt_angle", 0), 1) + "°",
                f"{w.msg_or_code('emotion', top_emotion)} ({top_score})",
            ])
        story.append(_make_table(
            _escape_tree(f_headers), f_rows,
            col_widths=[1.2 * cm, 2 * cm, 2.5 * cm, 2.5 * cm, 1.8 * cm, 1.8 * cm, 3.5 * cm],
            styles_dict=styles,
        ))
        story.append(Spacer(1, 3 * mm))

    # Modality profile table (8 markers)
    modality = _safe_get(inter, "modality_profile", default={})
    if modality:
        story.append(Paragraph(esc(w("rep.modality_profile_8", modality=w.modality())), styles["heading2"]))
        m_headers = [w("rep.col.marker"), w("rep.col.value01"), w("rep.col.level")]
        m_rows = []
        for key in MODALITY_MARKERS:
            val = modality.get(key)
            if val is not None:
                m_rows.append([w.marker(key), w.num(val), w.level(val)])
        if m_rows:
            story.append(_make_table(
                _escape_tree(m_headers), _escape_tree(m_rows),
                col_widths=[5.5 * cm, 3 * cm, 3 * cm],
                styles_dict=styles,
            ))
            story.append(Spacer(1, 3 * mm))

    story.extend(_pdf_figure(figs, "interactive", styles, w))
    story.extend(_pdf_figure(figs, "interactive_diagram", styles, w))

    # Interactive interpretation
    inter_interp = _safe_get(inter, "interpretation", default="")
    if inter_interp:
        story.append(Paragraph(esc(w("rep.interpretation")), styles["heading2"]))
        story.append(Paragraph(inter_interp, styles["interpretation"]))

    # ------------------------------------------------------------------
    # 5. Compositional Analysis
    # ------------------------------------------------------------------
    comp = results.get("compositional") or {}
    story.append(Paragraph(esc(w("rep.s4")), styles["heading1"]))
    story.append(_section_separator())

    comp_type = _safe_get(comp, "composition_type", default=None)
    story.append(field(w("rep.composition_type"), esc(w.comp_type(comp_type))))

    if comp_type == "centred":
        story.append(field(w("rep.centred_subtype"), w.v(_safe_get(comp, "centred_subtype", default=None))))
    else:
        axes = _safe_get(comp, "polarization_axes", default=[])
        if axes:
            axes_str = ", ".join(a.replace("_", "/") if w.en else w.v(a) for a in axes)
            story.append(field(w.ed("rep.polarization_axes"), esc(axes_str)))

    if _safe_get(comp, "has_triptych", default=False):
        orientation = _safe_get(comp, "triptych_orientation", default="")
        story.append(field(w("rep.triptych"),
                           w("rep.triptych_yes", orientation=w.msg_or_code("dir", orientation)
                             if orientation else "")))

    story.append(field(w("rep.dominant_structure"), w.v(_safe_get(comp, "dominant_structure", default=None))))

    # Zones table
    zones = _safe_get(comp, "zones", default=[])
    if zones:
        story.append(Paragraph(esc(w("rep.spatial_zones")), styles["heading2"]))
        z_headers = [w("rep.col.zone"), w("rep.col.position"), w("rep.col.semiotic_label"),
                     w("rep.col.saliency"), w("rep.col.weight"), w("rep.col.info_value")]
        z_rows = []
        for z in zones:
            z_rows.append([
                z.get("zone_id", ""),
                z.get("position_label", "") if w.en else w.msg_or_code("pos", z.get("position_label", "")),
                w.labels(z.get("semiotic_label", "")),
                w.num(z.get("mean_saliency", 0)),
                w.num(z.get("visual_weight", 0)),
                w.num(z.get("information_value_score", 0)),
            ])
        story.append(_make_table(
            _escape_tree(z_headers), z_rows,
            col_widths=[1.8 * cm, 2.5 * cm, 3 * cm, 2.2 * cm, 2.2 * cm, 2.5 * cm],
            styles_dict=styles,
        ))
        story.append(Spacer(1, 3 * mm))

    # Colour palette
    palette = _safe_get(comp, "color_palette", default=[])
    if palette:
        story.append(Paragraph(esc(w("rep.colour_palette")), styles["heading2"]))
        palette_table = _colour_swatch_table(palette, styles, w)
        if palette_table:
            story.append(palette_table)
            story.append(Spacer(1, 3 * mm))

    # Framing analysis
    framing = _safe_get(comp, "framing", default={})
    if framing:
        story.append(Paragraph(esc(w("rep.framing_analysis")), styles["heading2"]))
        story.append(field(w("rep.disconnection_score"),
                           w.num(_safe_get(framing, "disconnection_score", default=None))))
        story.append(field(w("rep.connection_score"), w.num(_safe_get(framing, "connection_score", default=None))))
        story.append(field(w("rep.frame_lines"), esc(w("rep.n_detected", n=len(framing.get("frame_lines", []))))))
        bar = " &nbsp;|&nbsp; "
        story.append(Paragraph(
            f"<b>{esc(w('rep.empty_space'))}{w.colon}</b> {framing.get('empty_space_regions', 0)}"
            f"{bar}<b>{esc(w('rep.colour_discontinuities'))}{w.colon}</b> {framing.get('colour_discontinuities', 0)}"
            f"{bar}<b>{esc(w('rep.colour_continuities'))}{w.colon}</b> {framing.get('colour_continuities', 0)}",
            styles["body"],
        ))
        story.append(Paragraph(
            f"<b>{esc(w('rep.visual_vectors'))}{w.colon}</b> {framing.get('visual_vectors', 0)}"
            f"{bar}<b>{esc(w('rep.shape_rhymes'))}{w.colon}</b> {framing.get('shape_rhymes', 0)}",
            styles["body"],
        ))

    # Reading path
    reading_path = _safe_get(comp, "reading_path", default={})
    if reading_path:
        story.append(Paragraph(esc(w("rep.reading_path")), styles["heading2"]))
        waypoints = _safe_get(reading_path, "waypoints", default=[])
        story.append(field(w("rep.path_shape"), w.v(_safe_get(reading_path, "path_shape", default=None))))
        story.append(field(w("rep.linear"), w.yes_no(_safe_get(reading_path, "is_linear", default=False))))
        story.append(field(w("rep.waypoints"), len(waypoints)))

        if waypoints:
            wp_headers = ["#", "X", "Y", w("rep.col.saliency"), w("rep.col.label")]
            wp_rows = []
            for i, wp in enumerate(waypoints[:10], start=1):
                wp_rows.append([
                    str(i),
                    w.num(wp.get("x", 0), 3),
                    w.num(wp.get("y", 0), 3),
                    w.num(wp.get("saliency", 0)),
                    w.labels(wp.get("label", "")),
                ])
            story.append(_make_table(
                _escape_tree(wp_headers), wp_rows,
                col_widths=[1.2 * cm, 2.5 * cm, 2.5 * cm, 2.5 * cm, 5 * cm],
                styles_dict=styles,
            ))
            story.append(Spacer(1, 3 * mm))

    story.extend(_pdf_figure(figs, "compositional", styles, w))
    story.extend(_pdf_figure(figs, "composition_diagram", styles, w, width=12 * cm))

    # Compositional interpretation
    comp_interp = _safe_get(comp, "interpretation", default="")
    if comp_interp:
        story.append(Paragraph(esc(w("rep.interpretation")), styles["heading2"]))
        story.append(Paragraph(comp_interp, styles["interpretation"]))

    m_lines = materiality_lines(results, w.lang)
    if comp.get("colour_profile") or m_lines:
        story.append(Paragraph(esc(w("rep.colour_materiality")), styles["heading1"]))
        story.append(_section_separator())
        story.extend(_pdf_figure(figs, "colour_strip", styles, w, width=12 * cm))
        if comp.get("colour_profile"):
            story.append(Paragraph(esc(w("rep.colour_features")), styles["heading2"]))
            story.append(_make_table(_escape_tree([w("rep.col.feature"), w("rep.col.score"), w("rep.col.scale")]),
                                     _escape_tree(colour_rows(comp, w.lang)), styles_dict=styles))
        if m_lines:
            story.append(Paragraph(esc(w("rep.materiality_ch7")), styles["heading2"]))
            for line in m_lines:
                story.append(Paragraph(line, styles["body"]))

    v_comp, v_rel = verbal_lines(results, w.lang)
    if v_comp or v_rel:
        story.append(Paragraph(esc(w("rep.verbal_heading")), styles["heading1"]))
        story.append(_section_separator())
        story.extend(_pdf_figure(figs, "verbal", styles, w))
        if v_comp:
            story.append(Paragraph(esc(w("rep.text_in_composition")), styles["heading2"]))
            for line in v_comp:
                story.append(Paragraph(html.escape(line), styles["body"]))
        if v_rel:
            story.append(Paragraph(esc(w("rep.image_text_relation")), styles["heading2"]))
            for line in v_rel:
                story.append(Paragraph(html.escape(line), styles["body"]))
            story.append(Paragraph(html.escape(w("rep.verbal_note")), styles["body"]))

    rows = review_rows(results, w.lang)
    if rows:
        story.append(Paragraph(esc(w("rep.review")), styles["heading1"]))
        story.append(_section_separator())
        story.append(Paragraph(esc(w("rep.review_note")), styles["body"]))
        story.append(Spacer(1, 3 * mm))
        story.append(_make_table(_escape_tree([w("rep.col.label"), w("rep.col.value"), w("rep.col.status")]),
                                 _escape_tree(rows), styles_dict=styles))
        story.append(Spacer(1, 6 * mm))

    # ------------------------------------------------------------------
    # 7. Reference
    # ------------------------------------------------------------------
    story.append(Paragraph(esc(w("rep.references")), styles["heading1"]))
    story.append(_section_separator())
    story.append(Paragraph(html.escape(reference()), styles["reference"]))
    if v_rel:
        story.append(Paragraph(html.escape(MARTINEC_SALWAY), styles["reference"]))
    story.append(Spacer(1, 4 * mm))
    story.append(Paragraph(
        "Aria, M. (2026). SemioVis: Visual Social Semiotics Analysis Tool. "
        '<a href="https://github.com/massimoaria/SemioVis">'
        "https://github.com/massimoaria/SemioVis</a>",
        styles["reference"],
    ))
    story.append(Spacer(1, 8 * mm))
    story.append(Paragraph(esc(w("rep.footer")), styles["footer"]))

    # Build the PDF
    doc.build(story)
    return output_path


# ---------------------------------------------------------------------------
# DOCX builder
# ---------------------------------------------------------------------------

def _build_docx(image_id: str, results: dict, output_path: Path, figs: dict | None = None,
                lang: str | None = None) -> Path:
    """Build a DOCX report using python-docx."""
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml.ns import qn
    from docx.shared import Inches, Pt, RGBColor

    w = Words(lang)
    doc = Document()

    # Style configuration
    style = doc.styles["Normal"]
    font = style.font
    font.name = "Calibri"
    font.size = Pt(10)
    # Proofing language of the text (Word's spell checker and hyphenation).
    rpr = style.element.get_or_add_rPr()
    lang_el = rpr.find(qn("w:lang"))
    if lang_el is None:
        lang_el = rpr.makeelement(qn("w:lang"), {})
        rpr.append(lang_el)
    lang_el.set(qn("w:val"), {"en": "en-GB", "it": "it-IT", "fr": "fr-FR", "es": "es-ES"}[w.lang])
    doc.core_properties.language = w.lang
    doc.core_properties.title = w("rep.header")

    def table(headers: list[str], rows: list[list[str]]) -> None:
        t = doc.add_table(rows=1, cols=len(headers))
        t.style = "Light Grid Accent 1"
        for cell, h in zip(t.rows[0].cells, headers):
            cell.text = h
        for row in rows:
            for cell, v in zip(t.add_row().cells, row):
                cell.text = v

    # ------------------------------------------------------------------
    # 1. Title
    # ------------------------------------------------------------------
    title_para = doc.add_heading("SemioVis", level=0)
    title_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle = doc.add_paragraph(w("rep.title"))
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle.runs[0].font.size = Pt(14)
    subtitle.runs[0].font.color.rgb = RGBColor(0x66, 0x66, 0x66)

    doc.add_paragraph(f"{w('rep.image_id')}{w.colon} {image_id}").alignment = WD_ALIGN_PARAGRAPH.CENTER
    doc.add_paragraph(f"{w('rep.generated')}{w.colon} {w.generated()}").alignment = WD_ALIGN_PARAGRAPH.CENTER

    # Thumbnail
    thumbnail_b64 = results.get("thumbnail_base64")
    if thumbnail_b64:
        try:
            img_data = base64.b64decode(thumbnail_b64)
            buf = io.BytesIO(img_data)
            doc.add_picture(buf, width=Inches(3))
            doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
        except Exception as exc:
            logger.warning("Failed to insert thumbnail into DOCX: %s", exc)

    doc.add_page_break()

    # ------------------------------------------------------------------
    # 2. Image Metadata
    # ------------------------------------------------------------------
    doc.add_heading(w("rep.s1"), level=1)
    meta = results.get("image_meta") or {}
    doc.add_paragraph(f"{w('rep.image_id')}{w.colon} {image_id}")
    for key in ("width", "height", "format"):
        doc.add_paragraph(f"{w('rep.' + key)}{w.colon} {meta.get(key, w('rep.na'))}")

    # ------------------------------------------------------------------
    # 3. Representational Analysis
    # ------------------------------------------------------------------
    rep = results.get("representational") or {}
    doc.add_heading(w("rep.s2"), level=1)
    doc.add_paragraph(f"{w('rep.structure_type')}{w.colon} {w.v(_safe_get(rep, 'structure_type', default=None))}")
    subtype = _safe_get(rep, "narrative_subtype") or _safe_get(rep, "conceptual_subtype") or None
    doc.add_paragraph(f"{w('rep.subtype')}{w.colon} {w.v(subtype)}")
    doc.add_paragraph(f"{w('rep.vector_count')}{w.colon} {_safe_get(rep, 'vector_count', default=0)}")
    doc.add_paragraph(f"{w('rep.dominant_direction')}{w.colon} "
                      f"{w.msg_or_code('dir', _safe_get(rep, 'dominant_direction', default=None))}")

    participants = _safe_get(rep, "participants", default=[])
    if participants:
        doc.add_heading(w("rep.participants"), level=2)
        table([w("rep.col.label"), w("rep.col.confidence"), w("rep.col.human"), w("rep.col.animal")],
              [[object_name(p.get("label", ""), w.lang), w.num(p.get("confidence", 0)), w.yes_no(p.get("is_human")),
                w.yes_no(p.get("is_animal"))] for p in participants])

    _docx_figure(doc, figs, "representational", w)

    interp_text = _safe_get(rep, "interpretation", default="")
    if interp_text:
        doc.add_heading(w("rep.interpretation"), level=2)
        doc.add_paragraph(interp_text)

    # ------------------------------------------------------------------
    # 4. Interactive Analysis
    # ------------------------------------------------------------------
    inter = results.get("interactive") or {}
    doc.add_heading(w("rep.s3"), level=1)
    involvement = _safe_get(inter, "involvement", default=None)
    for label, value in (
        (w("rep.vertical_angle"), w.v(_safe_get(inter, "vertical_angle", default=None))),
        (w("rep.horizontal_angle"), w.v(_safe_get(inter, "horizontal_angle", default=None))),
        (w("rep.power_relation"), w.v(_safe_get(inter, "power_relation", default=None))),
        (w("rep.involvement"), w.v(involvement, f"involvement:{involvement}")),
        (w("rep.coding_orientation"), w.v(_safe_get(inter, "coding_orientation", default=None))),
        (w("rep.modality_score", modality=w.modality()), w.num(_safe_get(inter, "modality_score", default=None))),
    ):
        doc.add_paragraph(f"{label}{w.colon} {value}")

    faces = _safe_get(inter, "faces", default=[])
    if faces:
        doc.add_heading(w("rep.face_analysis"), level=2)
        rows = []
        for face in faces:
            emotions = face.get("emotions", {})
            top_emotion = max(emotions, key=emotions.get) if emotions else None
            rows.append([str(face.get("face_id", "")),
                         w.v(face.get("gaze_type")) if face.get("gaze_type") else "",
                         w.v(face.get("social_distance")) if face.get("social_distance") else "",
                         w.v(face.get("shot_type")) if face.get("shot_type") else "",
                         w.msg_or_code("emotion", top_emotion)])
        table([w("rep.col.id"), w("rep.col.gaze"), w("rep.col.distance"), w("rep.col.shot"),
               w("rep.col.top_emotion")], rows)

    modality = _safe_get(inter, "modality_profile", default={})
    if modality:
        doc.add_heading(w("rep.modality_profile", modality=w.modality()), level=2)
        table([w("rep.col.marker"), w("rep.col.value"), w("rep.col.level")],
              [[w.marker(k), w.num(modality[k]), w.level(modality[k])]
               for k in MODALITY_MARKERS if modality.get(k) is not None])

    _docx_figure(doc, figs, "interactive", w)
    _docx_figure(doc, figs, "interactive_diagram", w)

    inter_interp = _safe_get(inter, "interpretation", default="")
    if inter_interp:
        doc.add_heading(w("rep.interpretation"), level=2)
        doc.add_paragraph(inter_interp)

    # ------------------------------------------------------------------
    # 5. Compositional Analysis
    # ------------------------------------------------------------------
    comp = results.get("compositional") or {}
    doc.add_heading(w("rep.s4"), level=1)
    doc.add_paragraph(f"{w('rep.composition_type')}{w.colon} "
                      f"{w.comp_type(_safe_get(comp, 'composition_type', default=None))}")
    doc.add_paragraph(f"{w('rep.dominant_structure')}{w.colon} "
                      f"{w.v(_safe_get(comp, 'dominant_structure', default=None))}")

    zones = _safe_get(comp, "zones", default=[])
    if zones:
        doc.add_heading(w("rep.spatial_zones"), level=2)
        table([w("rep.col.zone"), w("rep.col.position"), w("rep.col.semiotic_label"),
               w("rep.col.saliency"), w("rep.col.weight")],
              [[z.get("zone_id", ""),
                z.get("position_label", "") if w.en else w.msg_or_code("pos", z.get("position_label", "")),
                w.labels(z.get("semiotic_label", "")),
                w.num(z.get("mean_saliency", 0)), w.num(z.get("visual_weight", 0))] for z in zones])

    framing = _safe_get(comp, "framing", default={})
    if framing:
        doc.add_heading(w("rep.framing_analysis"), level=2)
        doc.add_paragraph(
            f"{w('rep.disconnection')}{w.colon} {w.num(framing.get('disconnection_score'))} | "
            f"{w('rep.connection')}{w.colon} {w.num(framing.get('connection_score'))}"
        )

    reading_path = _safe_get(comp, "reading_path", default={})
    if reading_path:
        doc.add_heading(w("rep.reading_path"), level=2)
        doc.add_paragraph(
            f"{w('rep.shape')}{w.colon} {w.v(_safe_get(reading_path, 'path_shape', default=None))} | "
            f"{w('rep.linear')}{w.colon} {w.yes_no(reading_path.get('is_linear'))} | "
            f"{w('rep.waypoints')}{w.colon} {len(reading_path.get('waypoints', []))}"
        )

    _docx_figure(doc, figs, "compositional", w)
    _docx_figure(doc, figs, "composition_diagram", w, 12)

    comp_interp = _safe_get(comp, "interpretation", default="")
    if comp_interp:
        doc.add_heading(w("rep.interpretation"), level=2)
        doc.add_paragraph(comp_interp)

    m_lines = materiality_lines(results, w.lang)
    if comp.get("colour_profile") or m_lines:
        doc.add_heading(w("rep.colour_materiality"), level=1)
        _docx_figure(doc, figs, "colour_strip", w, 12)
        if comp.get("colour_profile"):
            doc.add_heading(w("rep.colour_features"), level=2)
            table([w("rep.col.feature"), w("rep.col.score"), w("rep.col.scale")], colour_rows(comp, w.lang))
        if m_lines:
            doc.add_heading(w("rep.materiality_ch7"), level=2)
            for line in m_lines:
                doc.add_paragraph(line)

    v_comp, v_rel = verbal_lines(results, w.lang)
    if v_comp or v_rel:
        doc.add_heading(w("rep.verbal_heading"), level=1)
        _docx_figure(doc, figs, "verbal", w)
        if v_comp:
            doc.add_heading(w("rep.text_in_composition"), level=2)
            for line in v_comp:
                doc.add_paragraph(line)
        if v_rel:
            doc.add_heading(w("rep.image_text_relation"), level=2)
            for line in v_rel:
                doc.add_paragraph(line)
            doc.add_paragraph(w("rep.verbal_note"))

    rows = review_rows(results, w.lang)
    if rows:
        doc.add_heading(w("rep.review"), level=1)
        doc.add_paragraph(w("rep.review_note"))
        table([w("rep.col.label"), w("rep.col.value"), w("rep.col.status")], rows)

    # ------------------------------------------------------------------
    # 7. Reference
    # ------------------------------------------------------------------
    doc.add_heading(w("rep.references"), level=1)
    doc.add_paragraph(reference())
    if v_rel:
        doc.add_paragraph(MARTINEC_SALWAY)
    doc.add_paragraph(
        "Aria, M. (2026). SemioVis: Visual Social Semiotics Analysis Tool. "
        "https://github.com/massimoaria/SemioVis"
    )

    para = doc.add_paragraph(w("rep.footer"))
    para.alignment = WD_ALIGN_PARAGRAPH.CENTER

    doc.save(str(output_path))
    return output_path


# ---------------------------------------------------------------------------
# HTML builder
# ---------------------------------------------------------------------------

_HTML_TEMPLATE = """\
<!DOCTYPE html>
<html lang="{{ w.lang }}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{{ w('rep.html_title', image_id=image_id) }}</title>
<style>
  body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
         max-width: 900px; margin: 0 auto; padding: 2em; color: #222; }
  h1 { color: #1a1a2e; border-bottom: 2px solid #0f3460; padding-bottom: 0.3em; }
  h2 { color: #0f3460; }
  h3 { color: #16213e; }
  table { border-collapse: collapse; width: 100%; margin: 1em 0; }
  th { background: #16213e; color: #fff; padding: 8px 12px; text-align: left; font-size: 0.9em; }
  td { border: 1px solid #ddd; padding: 6px 12px; font-size: 0.9em; }
  tr:nth-child(even) { background: #f0f4f8; }
  .interpretation { background: #f8f9fa; padding: 1em 1.5em; border-left: 4px solid #0f3460;
                     margin: 1em 0; font-style: italic; }
  .title-block { text-align: center; margin: 3em 0; }
  .title-block h1 { font-size: 2.2em; border: none; }
  .title-block p { color: #666; }
  .thumbnail { text-align: center; margin: 1.5em 0; }
  .thumbnail img { max-width: 400px; border: 1px solid #ddd; border-radius: 4px; }
  figure { margin: 1.2em 0; } figure img { max-width: 100%; border: 1px solid #ddd; border-radius: 4px; }
  figcaption { font-style: italic; color: #555; font-size: 0.9em; margin-top: 0.3em; }
  .swatch { display: inline-block; width: 40px; height: 24px; border: 1px solid #999;
             border-radius: 3px; vertical-align: middle; margin-right: 6px; }
  .ref { font-style: italic; margin: 2em 0; }
  .footer { text-align: center; color: #999; font-size: 0.85em; margin-top: 3em;
             border-top: 1px solid #ddd; padding-top: 1em; }
  @media print { body { max-width: none; } }
</style>
</head>
<body>

<div class="title-block">
  <h1>SemioVis</h1>
  <p style="font-size:1.2em;">{{ w('rep.title') }}</p>
  <p>{{ w('rep.image_id') }}{{ w.colon }} {{ image_id }}</p>
  <p>{{ w('rep.generated') }}{{ w.colon }} {{ generated_at }}</p>
</div>

{% if thumbnail_base64 %}
<div class="thumbnail">
  <img src="data:image/jpeg;base64,{{ thumbnail_base64 }}" alt="{{ w('rep.alt_image') }}">
</div>
{% endif %}

<h1>{{ w('rep.s1') }}</h1>
<p><strong>{{ w('rep.image_id') }}{{ w.colon }}</strong> {{ image_id }}</p>
{% if meta %}
<p><strong>{{ w('rep.width') }}{{ w.colon }}</strong> {{ meta.get('width', w('rep.na')) }}
   | <strong>{{ w('rep.height') }}{{ w.colon }}</strong> {{ meta.get('height', w('rep.na')) }}
   | <strong>{{ w('rep.format') }}{{ w.colon }}</strong> {{ meta.get('format', w('rep.na')) }}</p>
{% endif %}

<h1>{{ w('rep.s2') }}</h1>
{% if rep %}
<p><strong>{{ w('rep.structure_type') }}{{ w.colon }}</strong> {{ w.v(rep.get('structure_type')) }}</p>
<p><strong>{{ w('rep.subtype') }}{{ w.colon }}</strong> {{ w.v(rep.get('narrative_subtype') or rep.get('conceptual_subtype')) }}</p>
<p><strong>{{ w('rep.vector_count') }}{{ w.colon }}</strong> {{ rep.get('vector_count', 0) }}
   | <strong>{{ w('rep.dominant_direction') }}{{ w.colon }}</strong> {{ w.msg_or_code('dir', rep.get('dominant_direction')) }}</p>

{% if rep.get('participants') %}
<h2>{{ w('rep.participants') }}</h2>
<table>
<tr><th>{{ w('rep.col.label') }}</th><th>{{ w('rep.col.confidence') }}</th><th>{{ w('rep.col.human') }}</th><th>{{ w('rep.col.animal') }}</th></tr>
{% for p in rep.participants %}
<tr><td>{{ p.get('label', '') }}</td>
    <td>{{ w.num(p.get('confidence', 0) * 1.0) }}</td>
    <td>{{ w.yes_no(p.get('is_human')) }}</td>
    <td>{{ w.yes_no(p.get('is_animal')) }}</td></tr>
{% endfor %}
</table>
{% endif %}

{% if figs.representational %}<figure><img src="{{ figs.representational }}" alt=""><figcaption>{{ captions.representational }}</figcaption></figure>{% endif %}
{% if rep.get('interpretation') %}
<h2>{{ w('rep.interpretation') }}</h2>
<div class="interpretation">{{ rep.interpretation }}</div>
{% endif %}
{% endif %}

<h1>{{ w('rep.s3') }}</h1>
{% if inter %}
<p><strong>{{ w('rep.vertical_angle') }}{{ w.colon }}</strong> {{ w.v(inter.get('vertical_angle')) }}
   | <strong>{{ w('rep.horizontal_angle') }}{{ w.colon }}</strong> {{ w.v(inter.get('horizontal_angle')) }}</p>
<p><strong>{{ w('rep.power_relation') }}{{ w.colon }}</strong> {{ w.v(inter.get('power_relation')) }}
   | <strong>{{ w('rep.involvement') }}{{ w.colon }}</strong> {{ w.v(inter.get('involvement'), 'involvement:' ~ inter.get('involvement')) }}</p>
<p><strong>{{ w('rep.coding_orientation') }}{{ w.colon }}</strong> {{ w.v(inter.get('coding_orientation')) }}
   | <strong>{{ w('rep.modality_score', modality=w.modality()) }}{{ w.colon }}</strong> {{ w.num(inter.get('modality_score', 0) * 1.0) }}</p>

{% if inter.get('faces') %}
<h2>{{ w('rep.face_analysis') }}</h2>
<table>
<tr><th>{{ w('rep.col.id') }}</th><th>{{ w('rep.col.gaze') }}</th><th>{{ w('rep.col.distance') }}</th><th>{{ w('rep.col.shot') }}</th><th>{{ w('rep.col.pan') }}</th><th>{{ w('rep.col.tilt') }}</th></tr>
{% for f in inter.faces %}
<tr><td>{{ f.face_id }}</td>
    <td>{{ w.v(f.gaze_type) if f.gaze_type else '' }}</td>
    <td>{{ w.v(f.get('social_distance')) if f.get('social_distance') else '' }}</td>
    <td>{{ w.v(f.get('shot_type')) if f.get('shot_type') else '' }}</td>
    <td>{{ w.num(f.get('pan_angle', 0) * 1.0, 1) }}&deg;</td>
    <td>{{ w.num(f.get('tilt_angle', 0) * 1.0, 1) }}&deg;</td></tr>
{% endfor %}
</table>
{% endif %}

{% if inter.get('modality_profile') %}
<h2>{{ w('rep.modality_profile', modality=w.modality()) }}</h2>
<table>
<tr><th>{{ w('rep.col.marker') }}</th><th>{{ w('rep.col.value') }}</th><th>{{ w('rep.col.level') }}</th></tr>
{% for key in markers %}
{% set val = inter.modality_profile.get(key, 0) %}
<tr><td>{{ w.marker(key) }}</td>
    <td>{{ w.num(val * 1.0) }}</td>
    <td>{{ w.level(val) }}</td></tr>
{% endfor %}
</table>
{% endif %}

{% if figs.interactive %}<figure><img src="{{ figs.interactive }}" alt=""><figcaption>{{ captions.interactive }}</figcaption></figure>{% endif %}
{% if figs.interactive_diagram %}<figure><img src="{{ figs.interactive_diagram }}" alt=""><figcaption>{{ captions.interactive_diagram }}</figcaption></figure>{% endif %}
{% if inter.get('interpretation') %}
<h2>{{ w('rep.interpretation') }}</h2>
<div class="interpretation">{{ inter.interpretation }}</div>
{% endif %}
{% endif %}

<h1>{{ w('rep.s4') }}</h1>
{% if comp %}
<p><strong>{{ w('rep.composition_type') }}{{ w.colon }}</strong> {{ w.comp_type(comp.get('composition_type')) }}
   | <strong>{{ w('rep.dominant_structure') }}{{ w.colon }}</strong> {{ w.v(comp.get('dominant_structure')) }}</p>

{% if comp.get('zones') %}
<h2>{{ w('rep.spatial_zones') }}</h2>
<table>
<tr><th>{{ w('rep.col.zone') }}</th><th>{{ w('rep.col.position') }}</th><th>{{ w('rep.col.semiotic_label') }}</th><th>{{ w('rep.col.saliency') }}</th><th>{{ w('rep.col.weight') }}</th></tr>
{% for z in comp.zones %}
<tr><td>{{ z.zone_id }}</td>
    <td>{{ z.position_label if w.en else w.msg_or_code('pos', z.position_label) }}</td>
    <td>{{ w.labels(z.semiotic_label) }}</td>
    <td>{{ w.num(z.get('mean_saliency', 0) * 1.0) }}</td>
    <td>{{ w.num(z.get('visual_weight', 0) * 1.0) }}</td></tr>
{% endfor %}
</table>
{% endif %}

{% if comp.get('color_palette') %}
<h2>{{ w('rep.colour_palette') }}</h2>
<table>
<tr><th>{{ w('rep.col.colour') }}</th><th>{{ w('rep.col.hex') }}</th><th>{{ w('rep.col.proportion') }}</th><th>{{ w('rep.col.zone') }}</th></tr>
{% for s in comp.color_palette %}
<tr><td><span class="swatch" style="background:{{ s.hex }};"></span></td>
    <td>{{ s.hex }}</td>
    <td>{{ pct(s.get('proportion', 0), 1, w.lang) }}</td>
    <td>{{ s.get('zone_association', '') if w.en else w.msg_or_code('pos', s.get('zone_association', '')) }}</td></tr>
{% endfor %}
</table>
{% endif %}

{% if comp.get('framing') %}
<h2>{{ w('rep.framing') }}</h2>
<p><strong>{{ w('rep.disconnection') }}{{ w.colon }}</strong> {{ w.num(comp.framing.get('disconnection_score', 0) * 1.0) }}
   | <strong>{{ w('rep.connection') }}{{ w.colon }}</strong> {{ w.num(comp.framing.get('connection_score', 0) * 1.0) }}</p>
{% endif %}

{% if comp.get('reading_path') %}
<h2>{{ w('rep.reading_path') }}</h2>
<p><strong>{{ w('rep.shape') }}{{ w.colon }}</strong> {{ w.v(comp.reading_path.get('path_shape')) }}
   | <strong>{{ w('rep.linear') }}{{ w.colon }}</strong> {{ w.yes_no(comp.reading_path.get('is_linear')) }}
   | <strong>{{ w('rep.waypoints') }}{{ w.colon }}</strong> {{ comp.reading_path.get('waypoints', [])|length }}</p>
{% endif %}

{% if figs.compositional %}<figure><img src="{{ figs.compositional }}" alt=""><figcaption>{{ captions.compositional }}</figcaption></figure>{% endif %}
{% if figs.composition_diagram %}<figure><img src="{{ figs.composition_diagram }}" alt=""><figcaption>{{ captions.composition_diagram }}</figcaption></figure>{% endif %}
{% if comp.get('interpretation') %}
<h2>{{ w('rep.interpretation') }}</h2>
<div class="interpretation">{{ comp.interpretation }}</div>
{% endif %}
{% endif %}

{% if colour_rows or materiality_lines %}
<h1>{{ w('rep.colour_materiality') }}</h1>
{% if figs.colour_strip %}<figure><img src="{{ figs.colour_strip }}" alt=""><figcaption>{{ captions.colour_strip }}</figcaption></figure>{% endif %}
{% if colour_rows %}
<h2>{{ w('rep.colour_features') }}</h2>
<table><tr><th>{{ w('rep.col.feature') }}</th><th>{{ w('rep.col.score') }}</th><th>{{ w('rep.col.scale') }}</th></tr>
{% for r in colour_rows %}<tr><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td></tr>{% endfor %}
</table>
{% endif %}
{% if materiality_lines %}
<h2>{{ w('rep.materiality_ch7') }}</h2>
{% for line in materiality_lines %}<p>{{ line }}</p>{% endfor %}
{% endif %}
{% endif %}

{% if verbal_comp or verbal_rel %}
<h1>{{ w('rep.verbal_heading') }}</h1>
{% if figs.verbal %}<figure><img src="{{ figs.verbal }}" alt=""><figcaption>{{ captions.verbal }}</figcaption></figure>{% endif %}
{% if verbal_comp %}
<h2>{{ w('rep.text_in_composition') }}</h2>
{% for line in verbal_comp %}<p>{{ line }}</p>{% endfor %}
{% endif %}
{% if verbal_rel %}
<h2>{{ w('rep.image_text_relation') }}</h2>
{% for line in verbal_rel %}<p>{{ line }}</p>{% endfor %}
<p>{{ w('rep.verbal_note') }}</p>
{% endif %}
{% endif %}

{% if review_rows %}
<h1>{{ w('rep.review') }}</h1>
<p>{{ w('rep.review_note') }}</p>
<table><tr><th>{{ w('rep.col.label') }}</th><th>{{ w('rep.col.value') }}</th><th>{{ w('rep.col.status') }}</th></tr>
{% for r in review_rows %}<tr><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td></tr>{% endfor %}
</table>
{% endif %}

<h1>{{ w('rep.references') }}</h1>
<p class="ref">{{ book_reference }}</p>
{% if verbal_rel %}<p class="ref">{{ martinec_salway }}</p>{% endif %}
<p class="ref">Aria, M. (2026). SemioVis: Visual Social Semiotics Analysis Tool.
<a href="https://github.com/massimoaria/SemioVis">https://github.com/massimoaria/SemioVis</a></p>

<div class="footer">{{ footer_head }} &mdash; <a href="https://github.com/massimoaria/SemioVis">https://github.com/massimoaria/SemioVis</a></div>
</body>
</html>
"""


def _build_html(image_id: str, results: dict, output_path: Path, figs: dict | None = None,
                lang: str | None = None) -> Path:
    """Build an HTML report using Jinja2."""
    from jinja2 import Environment

    w = Words(lang)
    env = Environment(autoescape=True)
    template = env.from_string(_HTML_TEMPLATE)
    comp = results.get("compositional") or {}
    verbal_comp, verbal_rel = verbal_lines(results, w.lang)
    caps = captions(w.lang)

    html_content = template.render(
        w=w,
        pct=pct,
        markers=MODALITY_MARKERS,
        image_id=image_id,
        generated_at=w.generated(),
        thumbnail_base64=results.get("thumbnail_base64"),
        meta=results.get("image_meta") or {},
        rep=results.get("representational") or {},
        inter=results.get("interactive") or {},
        comp=comp,
        review_rows=review_rows(results, w.lang),
        book_reference=reference(),
        figs={k: _b64(figs, k) for k in caps},
        captions=caps,
        colour_rows=colour_rows(comp, w.lang) if comp.get("colour_profile") else [],
        materiality_lines=materiality_lines(results, w.lang),
        verbal_comp=verbal_comp,
        verbal_rel=verbal_rel,
        martinec_salway=MARTINEC_SALWAY,
        footer_head=w("rep.footer").split(" — ")[0],
    )

    output_path.write_text(html_content, encoding="utf-8")
    return output_path


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

async def _texts_in(results: dict, lang: str) -> dict:
    """The results with every interpretation written in `lang`.

    An interpretation in another language (interpretation_language; results
    without it predate languages and are English) is written again from the
    same, possibly corrected, data by the engine chosen in Settings.
    """
    from core.interpretation import interpret_with_engine, interpretation_features
    out = dict(results)
    for kind in ("representational", "interactive", "compositional"):
        section = results.get(kind)
        if not isinstance(section, dict) or not section.get("interpretation"):
            continue
        if section.get("interpretation_language", "en") == lang:
            continue
        text, engine = await interpret_with_engine(kind, interpretation_features(kind, section), language=lang)
        out[kind] = {**section, "interpretation": text, "interpretation_engine": engine,
                     "interpretation_language": lang}
    return out


async def generate_report(
    image_id: str,
    results: dict,
    format: str = "pdf",
    language: str | None = None,
) -> Path:
    """Generate an analysis report in the requested format.

    Args:
        image_id: Unique identifier of the analysed image.
        results: Dictionary containing analysis results. Expected keys:
            - "representational": dict matching RepresentationalResult fields
            - "interactive": dict matching InteractiveResult fields
            - "compositional": dict matching CompositionalResult fields
            - "thumbnail_base64": optional base64-encoded image thumbnail
            - "image_meta": optional dict with width, height, format
        format: Output format — "pdf", "docx", or "html".
        language: "en", "it", "fr" or "es"; default: the language set in Settings.
            Interpretations in another language are written again in this one.

    Returns:
        Path to the generated report file in the report directory.

    Raises:
        ValueError: If format is not one of "pdf", "docx", "html".
    """
    if format not in ("pdf", "docx", "html"):
        raise ValueError(
            f"Unsupported report format: {format!r}. "
            f"Supported formats: pdf, docx, html."
        )
    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    lang = resolve(language)
    results = await _texts_in(results, lang)

    figs = await run_in_threadpool(_figures_for, image_id, results, lang)

    report_id = uuid.uuid4().hex[:12]
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
    output_path = REPORT_DIR / f"semiovis_report_{timestamp}_{report_id}.{format}"
    builder = {"pdf": _build_pdf, "docx": _build_docx, "html": _build_html}[format]
    return builder(image_id, results, output_path, figs, lang)
