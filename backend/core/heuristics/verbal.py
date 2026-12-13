"""Verbal text as an element of composition (Ch. 6).

The book reads a page that combines writing and pictures as one text: the
writing is "one of the elements" integrated by information value, salience
and framing (2nd ed. pp.175-178, 3rd ed. pp.179-184). From the text blocks
found by OCR (core/ocr.py) and the saliency map we suggest four labels, for
the analyst to confirm or change:

- Ideal/Real: picture at the top and text below it, the text "elaborating"
  the picture, or text at the top in the lead role (adverts: 2nd ed.
  pp.186-187, 3rd ed. pp.190-191).
- Given/New: picture on the left and text on the right, or the reverse
  (2nd ed. p.183; the 3rd edition does not restate it for text and picture).
- Framing between text and picture: a line separating them (segregation),
  empty space (separation) or text set over the picture (integration)
  (2nd ed. p.178, 3rd ed. pp.183, 204-208).
- Salience: whether the most salient element is verbal or pictorial (the
  salience ranking photo / headline / body text, 2nd ed. p.205; 3rd ed.
  pp.211-215).

Thresholds are implementation choices (the book gives none) and are listed
below and in docs/theory.md.
"""

from __future__ import annotations

import cv2
import numpy as np

GRID = 200                   # raster for text and picture masses
MIN_TEXT_SHARE = 0.003       # less text than this (of the area) counts as no text
MIN_TEXT_CHARS = 3           # ... or fewer characters in all
AXIS_DELTA = 0.15            # centre-of-mass offset that makes an Ideal/Real or Given/New split
PLAIN_DIST = 40.0            # RGB distance from the ground's median colour that still counts as the same ground
PLAIN_SHARE = 0.6            # share of such pixels around the text above which its ground is plain
TEXT_SAL_SHARE = 0.5         # share of all saliency on the text that makes the text most salient
RING = 0.02                  # width of the ring sampled around each block (share of the image)
LINE_SPAN = 0.6              # a frame line must span this share of the image to divide it


def text_mask(blocks: list[dict], size: int = GRID) -> np.ndarray:
    """Boolean raster of the text blocks."""
    m = np.zeros((size, size), dtype=np.uint8)
    for b in blocks:
        x1, y1, x2, y2 = b["bbox"]
        cv2.rectangle(m, (int(x1 * size), int(y1 * size)),
                      (max(int(x1 * size), int(np.ceil(x2 * size)) - 1),
                       max(int(y1 * size), int(np.ceil(y2 * size)) - 1)), 1, -1)
    return m.astype(bool)


def has_text(blocks: list[dict]) -> bool:
    if not blocks:
        return False
    chars = sum(len(b["text"].replace(" ", "")) for b in blocks)
    return chars >= MIN_TEXT_CHARS and float(text_mask(blocks).mean()) >= MIN_TEXT_SHARE


def _centre(weights: np.ndarray) -> tuple[float, float] | None:
    total = float(weights.sum())
    if total <= 0:
        return None
    ys, xs = np.mgrid[0:weights.shape[0], 0:weights.shape[1]]
    return float((xs * weights).sum() / total / weights.shape[1]), float((ys * weights).sum() / total / weights.shape[0])


def masses(blocks: list[dict], sal: np.ndarray) -> tuple[tuple[float, float] | None, tuple[float, float] | None]:
    """Centres of the verbal mass (block area) and of the pictorial mass (saliency outside the text)."""
    tm = text_mask(blocks)
    s = cv2.resize(sal.astype(np.float32), (GRID, GRID), interpolation=cv2.INTER_AREA)
    picture = np.where(tm, 0.0, s)
    return _centre(tm.astype(np.float32)), _centre(picture)


def ideal_real(text_c, picture_c) -> str:
    """Picture above and text below, or the reverse; 'none' when neither is clearly higher."""
    if text_c is None or picture_c is None:
        return "none"
    d = text_c[1] - picture_c[1]
    if d >= AXIS_DELTA:
        return "image_ideal_text_real"
    if d <= -AXIS_DELTA:
        return "text_ideal_image_real"
    return "none"


def given_new(text_c, picture_c, reading_direction: str = "ltr") -> str:
    """Picture left and text right (picture Given), or the reverse; flipped for right-to-left reading."""
    if text_c is None or picture_c is None:
        return "none"
    d = text_c[0] - picture_c[0]
    if reading_direction == "rtl":
        d = -d
    if d >= AXIS_DELTA:
        return "image_given_text_new"
    if d <= -AXIS_DELTA:
        return "text_given_image_new"
    return "none"


def most_salient(blocks: list[dict], sal: np.ndarray) -> str:
    """'text' when the peak of the (smoothed) saliency falls on a text block, or
    when the text holds at least TEXT_SAL_SHARE of all saliency (large lettering
    can dominate a page without holding its single peak); else 'image'."""
    h, w = sal.shape
    smooth = cv2.GaussianBlur(sal.astype(np.float32), (0, 0), max(1.0, min(h, w) / 40))
    y, x = np.unravel_index(int(np.argmax(smooth)), smooth.shape)
    px, py = x / w, y / h
    pad = 0.01
    for b in blocks:
        x1, y1, x2, y2 = b["bbox"]
        if x1 - pad <= px <= x2 + pad and y1 - pad <= py <= y2 + pad:
            return "text"
    on_text = cv2.resize(text_mask(blocks).astype(np.uint8), (w, h), interpolation=cv2.INTER_NEAREST) > 0
    total = float(sal.sum())
    if total > 0 and float(sal[on_text].sum()) / total >= TEXT_SAL_SHARE:
        return "text"
    return "image"


def plain_ground(blocks: list[dict], img_rgb: np.ndarray) -> float:
    """How plain the ground around the text is, in [0, 1]: per block, the share of
    pixels in a thin ring around it (other text excluded) that are close to the
    ring's median colour; then the area-weighted median over blocks. A thin rule
    or border crossing the ring barely lowers it; a picture behind the text does."""
    h, w = img_rgb.shape[:2]
    text = np.zeros((h, w), dtype=np.uint8)
    boxes = []
    for b in blocks:
        x1, y1, x2, y2 = (int(b["bbox"][0] * w), int(b["bbox"][1] * h), int(b["bbox"][2] * w), int(b["bbox"][3] * h))
        cv2.rectangle(text, (x1, y1), (x2, y2), 1, -1)
        boxes.append((x1, y1, x2, y2))
    r = max(2, int(RING * min(h, w)))
    shares, weights = [], []
    for x1, y1, x2, y2 in boxes:
        ring = np.zeros((h, w), dtype=np.uint8)
        cv2.rectangle(ring, (max(0, x1 - r), max(0, y1 - r)), (min(w - 1, x2 + r), min(h - 1, y2 + r)), 1, -1)
        px = img_rgb[(ring > 0) & (text == 0)].astype(np.float32)
        if len(px) < 10:
            continue
        dist = np.linalg.norm(px - np.median(px, axis=0), axis=1)
        shares.append(float((dist < PLAIN_DIST).mean()))
        weights.append(max(1, (x2 - x1) * (y2 - y1)))
    if not shares:
        return 1.0
    order = np.argsort(shares)
    cum = np.cumsum(np.array(weights, dtype=np.float64)[order])
    return float(np.array(shares)[order][int(np.searchsorted(cum, cum[-1] / 2))])


def _divides(line: dict, a: tuple[float, float], b: tuple[float, float]) -> bool:
    """A long horizontal (vertical) frame line lying between two points."""
    if line["orientation"] == "horizontal":
        if abs(line["x2"] - line["x1"]) < LINE_SPAN:
            return False
        y = (line["y1"] + line["y2"]) / 2
        return min(a[1], b[1]) < y < max(a[1], b[1])
    if abs(line["y2"] - line["y1"]) < LINE_SPAN:
        return False
    x = (line["x1"] + line["x2"]) / 2
    return min(a[0], b[0]) < x < max(a[0], b[0])


def framing(blocks: list[dict], img_rgb: np.ndarray, frame_lines: list[dict], text_c, picture_c) -> str:
    """Segregated by a line, separated by plain space, or integrated (text set over the picture)."""
    if text_c is not None and picture_c is not None and any(_divides(ln, text_c, picture_c) for ln in frame_lines):
        return "segregated"
    return "separated" if plain_ground(blocks, img_rgb) >= PLAIN_SHARE else "integrated"


def analyse_verbal(blocks: list[dict] | None, sal: np.ndarray, img_rgb: np.ndarray,
                   frame_lines: list[dict], reading_direction: str = "ltr") -> dict:
    """The verbal-text reading of an image; `available` is False without the OCR model."""
    if blocks is None:
        return {"available": False, "has_text": False, "blocks": [], "text_share": 0.0,
                "ideal_real": None, "given_new": None, "framing": None, "salience": None}
    present = has_text(blocks)
    out = {
        "available": True,
        "has_text": present,
        "blocks": blocks,
        "text_share": round(float(text_mask(blocks).mean()), 4) if blocks else 0.0,
        "ideal_real": None, "given_new": None, "framing": None, "salience": None,
    }
    if not present:
        return out
    text_c, picture_c = masses(blocks, sal)
    out.update({
        "ideal_real": ideal_real(text_c, picture_c),
        "given_new": given_new(text_c, picture_c, reading_direction),
        "framing": framing(blocks, img_rgb, frame_lines, text_c, picture_c),
        "salience": most_salient(blocks, sal),
    })
    return out
