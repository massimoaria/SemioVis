"""Distinctive features of colour and production technology (Ch. 7)."""

import numpy as np
import pytest

from core.heuristics import colour, materiality


def solid(rgb, size=(200, 300)):
    return np.full((*size, 3), rgb, np.uint8)


def test_grey_image_has_no_hue_or_purity():
    p = colour.colour_profile(solid((128, 128, 128)))
    assert p["hue"] is None and p["purity"] is None
    assert p["chromatic_share"] == 0
    assert p["saturation"] == pytest.approx(0, abs=0.01)


def test_red_is_warm_and_pure_cyan_is_cool_and_mixed():
    red = colour.colour_profile(solid((220, 20, 20)))
    cyan = colour.colour_profile(solid((20, 220, 220)))
    assert red["hue"] > 0.85 and red["purity"] == pytest.approx(1.0)
    assert cyan["hue"] < 0.15 and cyan["purity"] == pytest.approx(0.0)


def test_value_runs_from_dark_to_light():
    assert colour.colour_profile(solid((240, 240, 240)))["value"] > 0.9
    assert colour.colour_profile(solid((15, 15, 15)))["value"] < 0.1


def test_luminosity_counts_light_saturated_pixels():
    img = solid((30, 30, 30))
    img[:, :150] = (255, 230, 0)
    assert colour.colour_profile(img)["luminosity"] == 1.0
    assert colour.colour_profile(solid((30, 30, 30)))["luminosity"] == 0.0


def test_swatch_features():
    f = colour.swatch_features((220, 20, 20))
    assert f["hue"] > 0.85 and f["purity"] == pytest.approx(1.0)
    assert colour.swatch_features((128, 128, 128))["hue"] is None


def test_flat_graphic_is_synthesized():
    img = solid((240, 240, 240), (400, 600))
    img[50:200, 50:300] = (200, 30, 30)
    img[200:330, 380:520] = (30, 90, 200)
    r = materiality.classify_technology(img)
    assert r["technology"] == "synthesizing"
    assert r["confidence"] == "medium"


def test_noisy_image_reads_as_recording_with_low_confidence():
    rng = np.random.default_rng(0)
    y, x = np.mgrid[0:400, 0:600]
    base = np.stack([x / 600 * 200 + 30, y / 400 * 150 + 50, 120 + 0 * x], -1)
    img = np.clip(base + rng.normal(0, 3, base.shape), 0, 255).astype(np.uint8)
    r = materiality.classify_technology(img)
    assert r["technology"] == "recording"
    assert r["confidence"] == "low"
    assert any("confirm" in c for c in r["cues"])


def test_line_drawing_is_hand_made():
    # Hatching (a line every 3 px) on a figure, blank paper around it.
    img = solid((250, 250, 250), (400, 600))
    img[80:380:3, 100:500] = 20
    r = materiality.classify_technology(img)
    assert r["technology"] == "hand"


def test_camera_exif_is_a_recording_cue(tmp_path):
    from PIL import Image
    img = Image.fromarray(solid((120, 140, 160)))
    exif = Image.Exif()
    exif[0x010F] = "Canon"      # Make
    exif[0x0110] = "EOS R6"     # Model
    path = tmp_path / "photo.jpg"
    img.save(path, exif=exif)
    assert materiality.exif_cues(path)["camera"] is True
    r = materiality.classify_technology(np.asarray(img), path)
    assert r["technology"] == "recording"
