"""Figures for the reports: the image with each metafunction's overlays, and
two reference diagrams drawn by SemioVis (not reproductions of the book's
figures) with the analysed image's choices highlighted.

Overlays are JPEG and diagrams PNG bytes, or None when there is nothing to draw.
Coordinates in the results are normalised to 0-1.
"""

from __future__ import annotations

from io import BytesIO

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from core.edition import localise
from core.i18n import cap, object_name, resolve, term, tr

AMBER = (240, 168, 75)    # representational
BLUE = (108, 182, 255)    # interactive
VIOLET = (184, 156, 255)  # compositional
INK = (30, 32, 38)
GREY = (150, 152, 160)
PAPER = (255, 255, 255)
MAX_W = 1200


def _vera_path() -> str | None:
    """Bitstream Vera, shipped with reportlab: it has the accented letters and
    typographic quotes of Italian, French and Spanish, which Pillow's default lacks."""
    try:
        import reportlab
    except ImportError:
        return None
    from pathlib import Path
    path = Path(reportlab.__file__).parent / "fonts" / "Vera.ttf"
    return str(path) if path.exists() else None


_VERA = _vera_path()


def _font(size: int) -> ImageFont.ImageFont:
    if _VERA:
        try:
            return ImageFont.truetype(_VERA, size)
        except OSError:
            pass
    try:
        return ImageFont.load_default(size=size)
    except TypeError:  # Pillow < 10.1
        return ImageFont.load_default()


def _png(img: Image.Image) -> bytes:
    buf = BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


def _jpeg(img: Image.Image) -> bytes:
    """Photographs with overlays: JPEG keeps the reports small."""
    buf = BytesIO()
    img.save(buf, format="JPEG", quality=85)
    return buf.getvalue()


def _base(img_rgb: np.ndarray) -> Image.Image:
    im = Image.fromarray(img_rgb).convert("RGB")
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    return im


def _label(d: ImageDraw.ImageDraw, xy: tuple[float, float], text: str, colour, size: int):
    f = _font(size)
    x, y = xy
    box = d.textbbox((x, y), text, font=f)
    pad = max(2, size // 5)
    d.rectangle((box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad), fill=colour)
    d.text((x, y), text, fill=INK, font=f)


def _arrow(d: ImageDraw.ImageDraw, p1, p2, colour, width: int):
    d.line([p1, p2], fill=colour, width=width)
    v = np.subtract(p2, p1).astype(float)
    n = np.hypot(*v)
    if n < 1:
        return
    u = v / n
    s = max(8, width * 4)
    left = np.add(p2, -s * u + 0.5 * s * np.array([-u[1], u[0]]))
    right = np.add(p2, -s * u - 0.5 * s * np.array([-u[1], u[0]]))
    d.polygon([tuple(p2), tuple(left), tuple(right)], fill=colour)


def _is_process(v: dict) -> bool:
    return (v.get("source", "line") != "line" or v.get("from_participant") is not None
            or v.get("to_participant") is not None)


def representational_overlay(img_rgb: np.ndarray, rep: dict, lang: str = "en") -> bytes | None:
    if not rep or not rep.get("participants"):
        return None
    im = _base(img_rgb)
    d = ImageDraw.Draw(im)
    W, H = im.size
    lw, fs = max(2, W // 300), max(12, W // 60)
    for v in rep.get("vectors", []):
        if _is_process(v):
            _arrow(d, (v["x1"] * W, v["y1"] * H), (v["x2"] * W, v["y2"] * H), AMBER, lw)
    for p in rep["participants"]:
        x1, y1, x2, y2 = p["bbox"]
        d.rectangle((x1 * W, y1 * H, x2 * W, y2 * H), outline=AMBER, width=lw)
        roles = "+".join(term(r, lang) if lang != "en" else r for r in p.get("roles") or [])
        _label(d, (x1 * W + lw, max(0, y1 * H - fs - 6)), f"{object_name(p['label'], lang)}{' · ' + roles if roles else ''}", AMBER, fs)
    return _jpeg(im)


def interactive_overlay(img_rgb: np.ndarray, inter: dict, lang: str = "en") -> bytes | None:
    if not inter or not inter.get("faces"):
        return None
    im = _base(img_rgb)
    d = ImageDraw.Draw(im)
    W, H = im.size
    lw, fs = max(2, W // 300), max(12, W // 60)
    for f in inter["faces"]:
        x1, y1, x2, y2 = f["face_bbox"]
        demand = f.get("gaze_type") == "demand"
        d.rectangle((x1 * W, y1 * H, x2 * W, y2 * H), outline=BLUE if demand else GREY, width=lw)
        _label(d, (x1 * W, min(H - fs - 4, y2 * H + 4)), term("demand" if demand else "offer", lang), BLUE if demand else GREY, fs)
    return _jpeg(im)


def compositional_overlay(img_rgb: np.ndarray, comp: dict, lang: str = "en") -> bytes | None:
    if not comp or not comp.get("zones"):
        return None
    im = _base(img_rgb)
    d = ImageDraw.Draw(im)
    W, H = im.size
    lw, fs = max(2, W // 400), max(11, W // 70)
    n = 2 if len(comp["zones"]) == 4 else 3
    for k in range(1, n):
        d.line([(W * k / n, 0), (W * k / n, H)], fill=VIOLET, width=lw)
        d.line([(0, H * k / n), (W, H * k / n)], fill=VIOLET, width=lw)
    for i, z in enumerate(comp["zones"]):
        r, c = divmod(i, n)
        label = z["semiotic_label"]
        if lang != "en":
            label = " / ".join(term(p, lang) for p in label.split(" / "))
        _label(d, (W * c / n + 6, H * r / n + 6), label, VIOLET, fs)
    pts = [(p["x"] * W, p["y"] * H) for p in comp.get("reading_path", {}).get("waypoints", [])]
    if len(pts) > 1:
        d.line(pts, fill=(255, 255, 255), width=lw + 2)
        d.line(pts, fill=VIOLET, width=lw)
    rad = max(9, W // 90)
    for i, (x, y) in enumerate(pts, 1):
        d.ellipse((x - rad, y - rad, x + rad, y + rad), fill=VIOLET, outline=(255, 255, 255), width=2)
        d.text((x, y), str(i), fill=INK, font=_font(int(rad * 1.2)), anchor="mm")
    return _jpeg(im)


def verbal_overlay(img_rgb: np.ndarray, comp: dict) -> bytes | None:
    """The text blocks found by OCR, numbered in reading order."""
    v = (comp or {}).get("verbal_text") or {}
    if not v.get("has_text") or not v.get("blocks"):
        return None
    im = _base(img_rgb)
    d = ImageDraw.Draw(im)
    W, H = im.size
    lw, fs = max(2, W // 400), max(11, W // 70)
    for i, b in enumerate(v["blocks"], 1):
        pts = [(x * W, y * H) for x, y in b.get("quad") or []]
        if len(pts) < 3:
            x1, y1, x2, y2 = b["bbox"]
            pts = [(x1 * W, y1 * H), (x2 * W, y1 * H), (x2 * W, y2 * H), (x1 * W, y2 * H)]
        d.line([*pts, pts[0]], fill=(255, 255, 255), width=lw + 2)
        d.line([*pts, pts[0]], fill=VIOLET, width=lw)
        _label(d, (pts[0][0], max(0, pts[0][1] - fs - 6)), str(i), VIOLET, fs)
    return _jpeg(im)


# ---------------------------------------------------------------- diagrams

def _option_row(d, x, y, w, title, options, chosen, colour, fs):
    """A system as a row of options, the chosen one filled."""
    d.text((x, y), title, fill=INK, font=_font(fs + 2))
    y += fs + 10
    cw = w / len(options)
    for i, (code, text) in enumerate(options):
        box = (x + i * cw + 3, y, x + (i + 1) * cw - 3, y + fs * 2.4)
        on = code == chosen
        d.rounded_rectangle(box, radius=6, fill=colour if on else PAPER, outline=colour if on else GREY, width=2)
        size = fs  # longer labels (other languages) shrink to fit their box
        while size > 9 and d.textlength(text, font=_font(size)) > box[2] - box[0] - 10:
            size -= 1
        d.text(((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), text, fill=INK if on else GREY,
               font=_font(size), anchor="mm")
    return y + fs * 2.4 + 18


def interactive_diagram(inter: dict, lang: str = "en") -> bytes | None:
    """The interactive systems (Ch. 4) as rows of options, choices filled."""
    if not inter:
        return None
    from collections import Counter
    faces = inter.get("faces") or []
    contact = Counter(f.get("gaze_type") for f in faces).most_common(1)[0][0] if faces else "offer"
    W, fs = 1100, 18
    im = Image.new("RGB", (W, 400), PAPER)
    d = ImageDraw.Draw(im)
    y = 20
    def opts(*codes: str) -> list[tuple[str, str]]:
        return [(c, cap(term(c, lang))) for c in codes]

    y = _option_row(d, 30, y, W - 60, tr("fig.contact", lang), opts("demand", "offer"), contact, BLUE, fs)
    y = _option_row(d, 30, y, W - 60, tr("fig.distance", lang),
                    opts("intimate", "personal", "social", "public", "very_public"),
                    inter.get("main_social_distance"), BLUE, fs)
    y = _option_row(d, 30, y, W - 60, tr("fig.involvement", lang),
                    [(c, tr(f"fig.opt.{c}", lang)) for c in ("frontal", "oblique")],
                    inter.get("horizontal_angle"), BLUE, fs)
    _option_row(d, 30, y, W - 60, tr("fig.power", lang),
                [(c, tr(f"fig.opt.{c}", lang)) for c in ("high", "eye_level", "low")],
                inter.get("vertical_angle"), BLUE, fs)
    return _png(im)


def composition_diagram(comp: dict, lang: str = "en") -> bytes | None:
    """Visual space (Ch. 6): Given/New, Ideal/Real, Centre/Margin, active ones filled."""
    if not comp:
        return None
    W, H, m = 900, 600, 40
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    fs = 20
    axes = comp.get("polarization_axes") or []
    centred = comp.get("composition_type") == "centred"
    sub = comp.get("centred_subtype")
    soft = tuple(int(c + (255 - c) * 0.6) for c in VIOLET)
    x0, y0, x1, y1 = m, m, W - m, H - m - 40
    xm, ym = (x0 + x1) / 2, (y0 + y1) / 2
    if "ideal_real" in axes:
        d.rectangle((x0, y0, x1, ym), fill=soft)
    if "given_new" in axes:
        d.rectangle((xm, y0, x1, y1), fill=soft if "ideal_real" not in axes else VIOLET)
    if centred and sub == "triptych":
        third = (x1 - x0) / 3
        d.rectangle((x0 + third, y0, x1 - third, y1), fill=soft)
    d.rectangle((x0, y0, x1, y1), outline=INK, width=2)
    d.line([(xm, y0), (xm, y1)], fill=GREY, width=2)
    d.line([(x0, ym), (x1, ym)], fill=GREY, width=2)
    r = 85
    d.ellipse((xm - r, ym - r, xm + r, ym + r), fill=VIOLET if centred else PAPER, outline=INK, width=2)
    given, new, ideal, real = (term(c, lang) for c in ("Given", "New", "Ideal", "Real"))
    f = _font(fs)
    d.text((xm, ym), term("Centre", lang), fill=INK, font=f, anchor="mm")
    d.text(((x0 + xm) / 2, y0 + 30), f"{ideal} · {given}", fill=INK, font=f, anchor="mm")
    d.text(((xm + x1) / 2, y0 + 30), f"{ideal} · {new}", fill=INK, font=f, anchor="mm")
    d.text(((x0 + xm) / 2, y1 - 30), f"{real} · {given}", fill=INK, font=f, anchor="mm")
    d.text(((xm + x1) / 2, y1 - 30), f"{real} · {new}", fill=INK, font=f, anchor="mm")
    d.text((x0 + 12, ym - 30), term("Margin", lang), fill=GREY, font=f)
    if lang == "en":
        word = localise("polarized") if not centred else "centred"
        detail = (sub or "centre_margin").replace("_", "-") if centred else " + ".join(a.replace("_", "-") for a in axes) or "-"
    else:
        word = term("centred" if centred else "polarized", lang)
        detail = term(sub or "centre_margin", lang) if centred else " + ".join(term(a, lang) for a in axes) or "-"
    d.text((W / 2, H - 30), tr("fig.this_image", lang, word=word, detail=detail),
           fill=INK, font=_font(fs + 2), anchor="mm")
    return _png(im)


def colour_strip(comp: dict) -> bytes | None:
    """The palette as proportional bands."""
    pal = (comp or {}).get("color_palette") or []
    if not pal:
        return None
    W, H = 1000, 70
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    x = 0.0
    for s in pal:
        w = s["proportion"] * W
        d.rectangle((x, 0, x + w, H), fill=tuple(s["rgb"]))
        x += w
    return _png(im)


def build_figures(img_rgb: np.ndarray | None, results: dict, lang: str | None = None) -> dict[str, bytes]:
    """All figures available for these results, by key, labelled in `lang` (default: Settings)."""
    lang = resolve(lang)
    rep = results.get("representational") or {}
    inter = results.get("interactive") or {}
    comp = results.get("compositional") or {}
    out: dict[str, bytes | None] = {
        "interactive_diagram": interactive_diagram(inter, lang),
        "composition_diagram": composition_diagram(comp, lang),
        "colour_strip": colour_strip(comp),
    }
    if img_rgb is not None:
        out["representational"] = representational_overlay(img_rgb, rep, lang)
        out["interactive"] = interactive_overlay(img_rgb, inter, lang)
        out["compositional"] = compositional_overlay(img_rgb, comp, lang)
        out["verbal"] = verbal_overlay(img_rgb, comp)
    return {k: v for k, v in out.items() if v}


FIGURE_KEYS = ("representational", "interactive", "compositional", "interactive_diagram",
               "composition_diagram", "colour_strip", "verbal")


def captions(lang: str | None = None) -> dict[str, str]:
    """Caption of each figure in the language (default: Settings)."""
    return {k: tr(f"cap.{k}", lang) for k in FIGURE_KEYS}
