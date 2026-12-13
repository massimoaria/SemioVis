"""Verbal text: the OCR pipeline (skipped without its model files) and the
composition rules on synthetic layouts (always run)."""

import numpy as np
import pytest
from PIL import Image, ImageDraw, ImageFont

from core import ocr as O
from core.heuristics import verbal as V
from core.local_models import get_model_dir

HAS_OCR = (get_model_dir() / O.DET_FILE).exists() and (get_model_dir() / O.REC_FILE).exists()


def _font(size):
    for path in ("/System/Library/Fonts/Supplemental/Arial.ttf", "C:/Windows/Fonts/arial.ttf",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default(size=size)


def advert(text_at: str = "bottom", ground=(250, 248, 240), line: bool = False) -> np.ndarray:
    """A picture (busy block) and a caption, placed as asked."""
    w, h = 1200, 900
    img = Image.new("RGB", (w, h), ground)
    d = ImageDraw.Draw(img)
    rng = np.random.default_rng(1)
    pic = {"bottom": (100, 60, 1100, 520), "top": (100, 380, 1100, 860),
           "right": (40, 100, 640, 800), "left": (560, 100, 1160, 800)}[text_at]
    noise = Image.fromarray(rng.integers(0, 255, (pic[3] - pic[1], pic[2] - pic[0], 3), dtype=np.uint8))
    img.paste(noise, pic[:2])
    pos = {"bottom": (120, 640), "top": (120, 120), "right": (700, 400), "left": (60, 400)}[text_at]
    d.text(pos, "Città di Napoli", font=_font(56), fill=(20, 20, 20))
    if line:
        y = 580 if text_at == "bottom" else 340
        d.line([(30, y), (1170, y)], fill=(0, 0, 0), width=6)
    return np.array(img)


def block(x1, y1, x2, y2, text="Città di Napoli"):
    return {"bbox": [x1, y1, x2, y2], "quad": [], "text": text, "confidence": 0.99, "det_score": 0.9}


def saliency_on(box, size=(90, 120)):
    """A saliency map concentrated on a normalised box."""
    s = np.zeros(size, dtype=np.float32)
    h, w = size
    x1, y1, x2, y2 = box
    s[int(y1 * h):int(y2 * h), int(x1 * w):int(x2 * w)] = 1.0
    return s


# ---- rules (no model needed) ----

def test_no_text_below_thresholds():
    assert not V.has_text([])
    assert not V.has_text([block(0.1, 0.1, 0.12, 0.11, "ab")])
    assert V.has_text([block(0.1, 0.7, 0.5, 0.78)])


def test_ideal_real_and_given_new_from_mass_centres():
    text_low = [block(0.1, 0.75, 0.6, 0.85)]
    t, p = V.masses(text_low, saliency_on((0.1, 0.05, 0.9, 0.5)))
    assert V.ideal_real(t, p) == "image_ideal_text_real"
    text_high = [block(0.1, 0.1, 0.6, 0.2)]
    t, p = V.masses(text_high, saliency_on((0.1, 0.5, 0.9, 0.95)))
    assert V.ideal_real(t, p) == "text_ideal_image_real"
    text_right = [block(0.6, 0.4, 0.95, 0.5)]
    t, p = V.masses(text_right, saliency_on((0.02, 0.1, 0.5, 0.9)))
    assert V.given_new(t, p) == "image_given_text_new"
    assert V.given_new(t, p, "rtl") == "text_given_image_new"
    t, p = V.masses([block(0.3, 0.45, 0.7, 0.55)], saliency_on((0.3, 0.4, 0.7, 0.6)))
    assert V.ideal_real(t, p) == "none" and V.given_new(t, p) == "none"


def test_salience_peak_on_text_or_picture():
    blocks = [block(0.1, 0.75, 0.6, 0.85)]
    assert V.most_salient(blocks, saliency_on((0.1, 0.75, 0.6, 0.85))) == "text"
    assert V.most_salient(blocks, saliency_on((0.2, 0.1, 0.8, 0.5))) == "image"


def test_framing_separated_integrated_segregated():
    plain = advert("bottom")
    blocks = [block(0.09, 0.70, 0.45, 0.78)]
    t, p = V.masses(blocks, saliency_on((0.08, 0.07, 0.92, 0.58)))
    assert V.framing(blocks, plain, [], t, p) == "separated"
    line = {"x1": 0.02, "y1": 0.644, "x2": 0.98, "y2": 0.644, "orientation": "horizontal"}
    assert V.framing(blocks, plain, [line], t, p) == "segregated"
    short = {**line, "x1": 0.4, "x2": 0.6}
    assert V.framing(blocks, plain, [short], t, p) == "separated"
    over = advert("bottom")
    over[600:760, :, :] = np.random.default_rng(2).integers(0, 255, (160, 1200, 3))
    assert V.framing(blocks, over, [], t, p) == "integrated"


def test_analyse_verbal_without_model_and_without_text():
    sal = saliency_on((0.2, 0.2, 0.8, 0.8))
    img = np.zeros((90, 120, 3), dtype=np.uint8)
    off = V.analyse_verbal(None, sal, img, [])
    assert off["available"] is False and off["ideal_real"] is None
    none = V.analyse_verbal([], sal, img, [])
    assert none["available"] is True and none["has_text"] is False and none["framing"] is None


def test_unclip_and_det_size():
    import cv2
    box = np.array([[10, 10], [110, 10], [110, 30], [10, 30]], dtype=np.float32)
    big = O.unclip(box)
    assert cv2.contourArea(big) > cv2.contourArea(box)
    rh, rw = O.det_size(900, 1200)
    assert rh % 32 == 0 and rw % 32 == 0 and min(rh, rw) >= O.DET_MIN_SIDE - 16
    rh, rw = O.det_size(400, 300)
    assert min(rh, rw) >= O.DET_MIN_SIDE - 16


def test_ctc_decode_merges_repeats_and_drops_blanks():
    charset = ["", "a", "b", " "]
    p = np.eye(4)[[1, 1, 0, 1, 2, 2, 0, 3, 2]].astype(np.float32)
    assert O.ctc_decode(p, charset) == ("aab b", 1.0)
    assert O.ctc_decode(np.eye(4)[[0, 0]].astype(np.float32), charset) == ("", 0.0)


# ---- OCR (model files needed) ----

@pytest.fixture(scope="module")
def reader():
    if not HAS_OCR:
        pytest.skip("PP-OCRv6 model files not present")
    return O.Ocr(get_model_dir())


def test_ocr_reads_italian_with_accents(reader):
    blocks = reader(advert("bottom"))
    texts = [b["text"] for b in blocks]
    assert "Città di Napoli" in texts, texts
    b = blocks[texts.index("Città di Napoli")]
    assert all(0.0 <= v <= 1.0 for v in b["bbox"])
    assert 0.6 < b["bbox"][1] < 0.8 and b["confidence"] > 0.9


def test_ocr_on_noise_finds_little(reader):
    noise = np.random.default_rng(0).integers(0, 255, (480, 640, 3), dtype=np.uint8)
    assert not V.has_text(reader(noise))


@pytest.mark.parametrize("where,expected", [
    ("bottom", "image_ideal_text_real"), ("top", "text_ideal_image_real"),
])
def test_end_to_end_ideal_real(reader, where, expected):
    from core import vision
    img = advert(where)
    sal = vision.compute_saliency_spectral(img)
    v = V.analyse_verbal(reader(img), sal, img, [])
    assert v["has_text"] and v["ideal_real"] == expected, v
