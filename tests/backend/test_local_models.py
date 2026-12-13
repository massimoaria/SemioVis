"""Smoke tests for the ONNX model wrappers (skipped if model files are absent)."""

import numpy as np
import pytest

from core.local_models import LocalModels, get_model_dir

pytestmark = pytest.mark.skipif(
    not (get_model_dir() / "yolox_s.onnx").exists(), reason="model files not present")


@pytest.fixture(scope="module")
def models():
    m = LocalModels()
    m.load()
    return m


@pytest.fixture
def img():
    rng = np.random.default_rng(0)
    return rng.integers(0, 255, (360, 480, 3), dtype=np.uint8)


OPTIONAL = {"saliency", "text"}   # UNISAL ships only when exported; OCR is optional at run time (the build requires it)


def test_all_models_load(models):
    assert all(v for k, v in models.status.items() if k not in OPTIONAL), models.status


def test_outputs_are_normalised(models, img):
    for det in models.detect_objects(img) + models.detect_persons(img):
        assert all(0.0 <= v <= 1.0 for v in det["bbox"])
    assert isinstance(models.detect_faces(img), list)


def test_depth_map(models, img):
    depth = models.estimate_depth(img)
    assert depth.shape == img.shape[:2]
    assert depth.min() >= 0.0 and depth.max() <= 1.0


def test_learned_saliency_map(models):
    if not models.status["saliency"]:
        pytest.skip("unisal_salicon.onnx not exported")
    img = np.zeros((200, 300, 3), np.uint8)
    img[80:120, 200:240] = (255, 40, 40)          # one red square on black
    sal = models.predict_saliency(img)
    assert sal.shape == (200, 300) and 0.0 <= sal.min() and sal.max() == pytest.approx(1.0)
    y, x = np.unravel_index(np.argmax(sal), sal.shape)
    assert 60 <= y <= 140 and 180 <= x <= 260       # peak on the square
