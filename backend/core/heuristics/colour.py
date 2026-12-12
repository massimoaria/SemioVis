"""Distinctive features of colour (Ch. 7: 2nd ed. pp.233-235, 3rd ed. pp.245-247).

Kress & van Leeuwen treat a colour as a combination of values on several
scales, each with its own meaning potential: value, saturation, purity,
modulation, differentiation and hue (the 3rd edition adds transparency and
luminosity). The book defines the scales but gives no measurement; the
measures below are implementation choices, documented per function, and
return 0-1 with 1 at the pole named first in ``POLES``.

Saturation, differentiation and modulation are the same numbers as the
colour modality markers (``vision.compute_modality_cues``), so the two tabs
never disagree. Transparency is not measured: from pixels alone it cannot be
told apart from a pale colour.
"""

from __future__ import annotations

import cv2
import numpy as np

from core import vision

# Hues with a common single name (red, orange, yellow, green, blue, purple,
# magenta-pink), in OpenCV hue degrees (0-360). The book links purity to
# single colour names and gives cyan as an example of a mixed colour (p.234 /
# p.245), so cyan (180) is deliberately not a focal hue.
FOCAL_HUES = np.array([0.0, 30.0, 60.0, 120.0, 240.0, 280.0, 330.0])
PURITY_SPAN = 30.0     # angular distance (deg) at which a hue counts as fully mixed
CHROMATIC = 25         # HSV saturation (0-255) below which a pixel is treated as grey
WARMEST = 30.0         # hue angle of maximum warmth (orange-red); blue (210) is the coolest

POLES = {
    "value": ("light", "dark"),
    "saturation": ("intense", "pale / drained"),
    "purity": ("pure", "hybrid"),
    "modulation": ("modulated", "flat"),
    "differentiation": ("varied palette", "monochrome"),
    "hue": ("warm (red)", "cool (blue)"),
    "luminosity": ("glowing", "matt"),
}


def _hue_warmth(hue_deg: np.ndarray) -> np.ndarray:
    """1 at orange-red, 0 at blue, along the circle (the book's blue-red scale)."""
    return (1.0 + np.cos(np.deg2rad(hue_deg - WARMEST))) / 2.0


def _purity(hue_deg: np.ndarray) -> np.ndarray:
    """1 on a focal hue, 0 at PURITY_SPAN degrees or more from every focal hue."""
    d = np.abs(hue_deg[..., None] - FOCAL_HUES)
    d = np.minimum(d, 360.0 - d).min(axis=-1)
    return 1.0 - np.minimum(d, PURITY_SPAN) / PURITY_SPAN


def swatch_features(rgb: tuple[int, int, int]) -> dict:
    """The scales for one colour of the palette (value, saturation, hue, purity)."""
    px = np.uint8([[list(rgb)]])
    h, s, v = cv2.cvtColor(px, cv2.COLOR_RGB2HSV_FULL)[0, 0].astype(float)
    lab_l = cv2.cvtColor(px, cv2.COLOR_RGB2LAB)[0, 0, 0] / 255.0
    hue = np.array([h * 360.0 / 256.0])
    chromatic = s > CHROMATIC
    return {
        "value": round(float(lab_l), 3),
        "saturation": round(s / 255.0, 3),
        "hue": round(float(_hue_warmth(hue)[0]), 3) if chromatic else None,
        "purity": round(float(_purity(hue)[0]), 3) if chromatic else None,
    }


def colour_profile(img_rgb: np.ndarray, modality: dict | None = None) -> dict:
    """Image-level profile on the distinctive features of colour.

    - value: mean CIELAB lightness (1 = light).
    - saturation, differentiation, modulation: the modality markers.
    - purity: chroma-weighted closeness of the chromatic pixels' hues to a
      focal hue; None for an image without chromatic pixels.
    - hue: chroma-weighted warmth of the chromatic pixels; None if none.
    - luminosity: share of pixels that are both very light and saturated,
      the colours that seem to glow (x5, capped at 1); 3rd ed. only, filled
      for both editions and hidden by the UI in the 2nd.
    - chromatic_share: fraction of pixels with colour at all, for context.
    """
    small = img_rgb
    if max(img_rgb.shape[:2]) > 400:
        f = 400 / max(img_rgb.shape[:2])
        small = cv2.resize(img_rgb, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)
    m = modality or vision.compute_modality_cues(img_rgb)
    hsv = cv2.cvtColor(small, cv2.COLOR_RGB2HSV_FULL).reshape(-1, 3).astype(float)
    lab_l = cv2.cvtColor(small, cv2.COLOR_RGB2LAB)[:, :, 0].astype(float) / 255.0
    hue = hsv[:, 0] * 360.0 / 256.0
    sat, val = hsv[:, 1], hsv[:, 2]
    chrom = sat > CHROMATIC
    share = float(chrom.mean())

    purity = warmth = None
    if chrom.sum() >= 0.01 * len(chrom):
        w = sat[chrom]
        purity = float(np.average(_purity(hue[chrom]), weights=w))
        warmth = float(np.average(_hue_warmth(hue[chrom]), weights=w))
    glow = float(((val > 0.85 * 255) & (sat > 0.5 * 255)).mean())

    r = lambda x: None if x is None else round(float(x), 3)  # noqa: E731
    return {
        "value": r(lab_l.mean()),
        "saturation": r(m["colour_saturation"]),
        "purity": r(purity),
        "modulation": r(m["colour_modulation"]),
        "differentiation": r(m["colour_differentiation"]),
        "hue": r(warmth),
        "luminosity": r(min(1.0, glow * 5)),
        "chromatic_share": r(share),
    }
