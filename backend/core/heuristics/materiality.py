"""Production technology (Ch. 7: 2nd ed. pp.217-218, 3rd ed. pp.227-228).

The book distinguishes three classes of production technology: the hand
(brush, pencil, chisel), recording (photography, film) and synthesizing
(digital modelling), and stresses that the boundaries are not clear-cut
(hand-coloured or digitally altered photographs). From a file we can only
collect cues, so the result is a suggestion with a stated low confidence,
for the analyst to confirm or change.

Cues, all implementation choices:
- camera EXIF (Make/Model, exposure): strong cue for recording;
- sensor noise: a small, even high-frequency residual in smooth areas
  (photographs have it, digital graphics do not);
- flat fields: many blocks of exactly one colour (vector graphics, UI,
  digital illustration);
- few distinct colours;
- dense lines on a plain ground: drawing, engraving or print.
A reproduced painting is a photograph or scan as a file, so it reads as
recording unless the analyst says otherwise (the book's own example of a
transposition, 3rd ed. p.230).
"""

from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import ExifTags, Image

TECHNOLOGIES = ("hand", "recording", "synthesizing")
CAMERA_TAGS = {"Make", "Model", "ExposureTime", "FNumber", "ISOSpeedRatings", "FocalLength"}
LINE_TEXTURE = 30.0   # mean |Laplacian| above which the image is mostly drawn lines
SOFTWARE_HINTS = ("photoshop", "lightroom", "gimp", "illustrator", "inkscape", "procreate",
                  "midjourney", "dall", "stable diffusion", "firefly", "canva", "figma")


def exif_cues(path: Path) -> dict:
    """Camera and software tags from the original file (empty if none)."""
    try:
        with Image.open(path) as im:
            raw = im.getexif()
            tags = {ExifTags.TAGS.get(k, str(k)): v for k, v in raw.items()}
            tags.update({ExifTags.TAGS.get(k, str(k)): v
                         for k, v in raw.get_ifd(0x8769).items()})
    except Exception:  # unreadable or no EXIF: no cue
        return {"camera": False, "software": None}
    software = str(tags.get("Software", "")).strip() or None
    return {"camera": bool(CAMERA_TAGS & set(tags)) and bool(tags.get("Make") or tags.get("Model")),
            "software": software}


def pixel_cues(img_rgb: np.ndarray) -> dict:
    """Noise, flatness and colour-count measures on a 512 px copy."""
    f = min(1.0, 512 / max(img_rgb.shape[:2]))
    small = cv2.resize(img_rgb, None, fx=f, fy=f, interpolation=cv2.INTER_AREA) if f < 1 else img_rgb
    gray = cv2.cvtColor(small, cv2.COLOR_RGB2GRAY).astype(np.float32)
    h, w = gray.shape
    b = 8
    blocks = gray[: h // b * b, : w // b * b].reshape(h // b, b, w // b, b).swapaxes(1, 2).reshape(-1, b * b)
    std = blocks.std(axis=1)
    flat = float((std < 0.5).mean())
    # Residual after a 3x3 median: sensor noise in the smooth (not flat, not edge) blocks.
    g8 = gray.astype(np.uint8)
    resid = np.abs(gray - cv2.medianBlur(g8, 3).astype(np.float32))
    rb = resid[: h // b * b, : w // b * b].reshape(h // b, b, w // b, b).swapaxes(1, 2).reshape(-1, b * b)
    smooth = (std >= 0.5) & (std < 6.0)
    noise = float(np.median(rb[smooth].mean(axis=1))) if smooth.sum() >= 20 else 0.0
    q = (small // 8).reshape(-1, 3).astype(np.int32)
    colours = len(np.unique(q[:, 0] * 1024 + q[:, 1] * 32 + q[:, 2]))
    # Mid-frequency texture: Laplacian energy in non-flat blocks.
    lap = np.abs(cv2.Laplacian(gray, cv2.CV_32F))
    texture = float(lap.mean())
    chroma = float((cv2.cvtColor(small, cv2.COLOR_RGB2HSV)[:, :, 1] > 25).mean())
    return {"flat_share": round(flat, 3), "noise": round(noise, 3), "chromatic_share": round(chroma, 3),
            "colours": int(colours), "texture": round(texture, 2)}


def cue_text(cue: dict, lang: str | None = None) -> str:
    """One cue ({"key": ..., params}) as a phrase in the language (default: Settings)."""
    from core.i18n import pct, tr
    params = {}
    if "software" in cue:
        params["software"] = cue["software"]
    if "share" in cue:
        params["pct"] = pct(cue["share"], 0, lang)
    return tr(f"cue.{cue['key']}", lang, **params)


def classify_technology(img_rgb: np.ndarray, path: Path | None = None, lang: str | None = None) -> dict:
    """Suggest hand / recording / synthesizing with scores and readable cues.

    `cue_keys` are the cues as codes with their parameters, so a report can
    write them in another language; `cues` are the same phrases in `lang`.
    """
    px = pixel_cues(img_rgb)
    ex = exif_cues(path) if path else {"camera": False, "software": None}
    s = {"hand": 0.0, "recording": 0.0, "synthesizing": 0.0}
    cues: list[dict] = []

    if ex["camera"]:
        s["recording"] += 3
        cues.append({"key": "camera"})
    if ex["software"]:
        soft = ex["software"].lower()
        if any(k in soft for k in SOFTWARE_HINTS):
            s["synthesizing"] += 1
            cues.append({"key": "software", "software": ex["software"][:40]})

    lines = px["texture"] > LINE_TEXTURE
    if lines and (px["flat_share"] > 0.15 or px["chromatic_share"] < 0.05):
        s["hand"] += 2
        cues.append({"key": "lines"})
    elif px["flat_share"] > 0.35:
        s["synthesizing"] += 2
        cues.append({"key": "flat_share", "share": px["flat_share"]})
    elif px["flat_share"] > 0.15:
        s["synthesizing"] += 1
        cues.append({"key": "some_flat"})
    if px["colours"] < 400 and px["chromatic_share"] > 0.05 and not lines:
        s["synthesizing"] += 1
        cues.append({"key": "few_colours"})
    if px["noise"] >= 0.6 and px["flat_share"] < 0.1:
        s["recording"] += 1
        cues.append({"key": "grain"})

    order = sorted(TECHNOLOGIES, key=lambda k: -s[k])
    top, second = s[order[0]], s[order[1]]
    if top == 0:
        tech, conf = "recording", "low"
        cues.append({"key": "no_clear"})
    else:
        tech = order[0]
        conf = "medium" if top - second >= 2 and (ex["camera"] or top >= 3) else "low"
    if tech == "recording" and not ex["camera"]:
        cues.append({"key": "painting"})
    total = sum(s.values()) or 1.0
    return {"technology": tech, "confidence": conf,
            "scores": {k: round(v / total, 3) for k, v in s.items()},
            "cues": [cue_text(c, lang) for c in cues], "cue_keys": cues,
            "measures": px, "exif_software": ex["software"]}
