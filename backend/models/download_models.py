"""Fetch the ONNX model files at build time, verifying each SHA-256.

The app never downloads models at run time: the build puts these files into
the bundle. YOLOv8 is not on this list because it has no official ONNX
release; build it with export_yolo_onnx.py.

    python backend/models/download_models.py
"""

from __future__ import annotations

import hashlib
import sys
import urllib.request
from pathlib import Path

MODEL_DIR = Path(__file__).resolve().parent

# filename -> (url, sha256)
MODELS: dict[str, tuple[str, str]] = {
    "face_detection_yunet.onnx": (
        "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/"
        "face_detection_yunet_2023mar.onnx",
        "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4",
    ),
    "emotion-ferplus-8.onnx": (
        "https://github.com/onnx/models/raw/main/validated/vision/body_analysis/"
        "emotion_ferplus/model/emotion-ferplus-8.onnx",
        "a2a2ba6a335a3b29c21acb6272f962bd3d47f84952aaffa03b60986e04efa61c",
    ),
    "midas_v21_small_256.onnx": (
        "https://github.com/isl-org/MiDaS/releases/download/v2_1/model-small.onnx",
        "2d8c6cb8f415229daf1eb041024208e2608c9f98e17c81cc7c6ecb449c56fd58",
    ),
}


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def ensure_models(model_dir: Path = MODEL_DIR) -> bool:
    """Download missing or corrupt files. Returns True if all are valid."""
    model_dir.mkdir(parents=True, exist_ok=True)
    ok = True
    for name, (url, digest) in MODELS.items():
        path = model_dir / name
        if path.exists() and sha256(path) == digest:
            continue
        print(f"Downloading {name} ...")
        tmp = path.with_suffix(".part")
        try:
            urllib.request.urlretrieve(url, tmp)
            if sha256(tmp) != digest:
                raise ValueError("SHA-256 mismatch")
            tmp.replace(path)
            print(f"  ok ({path.stat().st_size / 1e6:.1f} MB)")
        except Exception as e:  # noqa: BLE001 - report every failure, keep going
            tmp.unlink(missing_ok=True)
            print(f"  FAILED: {e}", file=sys.stderr)
            ok = False
    return ok


if __name__ == "__main__":
    sys.exit(0 if ensure_models() else 1)
