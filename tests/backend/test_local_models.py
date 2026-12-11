"""Smoke tests for the ONNX model wrappers (skipped if model files are absent)."""

import numpy as np
import pytest

from core.local_models import LocalModels, get_model_dir

pytestmark = pytest.mark.skipif(
    not (get_model_dir() / "yolov8n.onnx").exists(), reason="model files not present")


@pytest.fixture(scope="module")
def models():
    m = LocalModels()
    m.load()
    return m


@pytest.fixture
def img():
    rng = np.random.default_rng(0)
    return rng.integers(0, 255, (360, 480, 3), dtype=np.uint8)


def test_all_models_load(models):
    assert all(models.status.values()), models.status


def test_outputs_are_normalised(models, img):
    for det in models.detect_objects(img) + models.detect_persons(img):
        assert all(0.0 <= v <= 1.0 for v in det["bbox"])
    assert isinstance(models.detect_faces(img), list)


def test_depth_map(models, img):
    depth = models.estimate_depth(img)
    assert depth.shape == img.shape[:2]
    assert depth.min() >= 0.0 and depth.max() <= 1.0
