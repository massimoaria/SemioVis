"""Fetch the ONNX model files at build time, verifying each SHA-256.

The app never downloads models at run time: the build puts these files into
the bundle. Every model is under a permissive licence (see README.md).

    python backend/models/download_models.py
"""

from __future__ import annotations

import hashlib
import sys
import urllib.request
import zipfile
from pathlib import Path

MODEL_DIR = Path(__file__).resolve().parent

# filename -> (url, sha256 of the extracted file, zip member or None)
MODELS: dict[str, tuple[str, str, str | None]] = {
    "yolox_s.onnx": (
        "https://github.com/Megvii-BaseDetection/YOLOX/releases/download/0.1.1rc0/yolox_s.onnx",
        "c5c2d13e59ae883e6af3b45daea64af4833a4951c92d116ec270d9ddbe998063",
        None,
    ),
    "rtmo_s.onnx": (
        "https://download.openmmlab.com/mmpose/v1/projects/rtmo/onnx_sdk/"
        "rtmo-s_8xb32-600e_body7-640x640-dac2bf74_20231211.zip",
        "d0703d40d19f3921da51ae725402d5fdae4d2478c7442072d3101bd396f370d8",
        "end2end.onnx",
    ),
    "face_detection_yunet.onnx": (
        "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/"
        "face_detection_yunet_2023mar.onnx",
        "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4",
        None,
    ),
    "emotion-ferplus-8.onnx": (
        "https://github.com/onnx/models/raw/main/validated/vision/body_analysis/"
        "emotion_ferplus/model/emotion-ferplus-8.onnx",
        "a2a2ba6a335a3b29c21acb6272f962bd3d47f84952aaffa03b60986e04efa61c",
        None,
    ),
    "midas_v21_small_256.onnx": (
        "https://github.com/isl-org/MiDaS/releases/download/v2_1/model-small.onnx",
        "2d8c6cb8f415229daf1eb041024208e2608c9f98e17c81cc7c6ecb449c56fd58",
        None,
    ),
    # PP-OCRv6 small (PaddlePaddle, Apache-2.0) as packaged by RapidOCR v3.10.0:
    # the recognition file carries its character set in the ONNX metadata.
    "ppocrv6_det_small.onnx": (
        "https://www.modelscope.cn/models/RapidAI/RapidOCR/resolve/v3.10.0/onnx/PP-OCRv6/det/PP-OCRv6_det_small.onnx",
        "090f04abcd9d9a7498bc4ebf677e4cb9bdce1fe4197ddb7e529f1ef44e1ff94f",
        None,
    ),
    "ppocrv6_rec_small.onnx": (
        "https://www.modelscope.cn/models/RapidAI/RapidOCR/resolve/v3.10.0/onnx/PP-OCRv6/rec/PP-OCRv6_rec_small.onnx",
        "6f327246b50388f3c176ae304bd95767ea6dc0c9ae92153ef8cbe210b3c14884",
        None,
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
    for name, (url, digest, member) in MODELS.items():
        path = model_dir / name
        if path.exists() and sha256(path) == digest:
            continue
        print(f"Downloading {name} ...")
        tmp = path.with_suffix(".part")
        try:
            urllib.request.urlretrieve(url, tmp)
            if member:
                with zipfile.ZipFile(tmp) as zf:
                    data = zf.read(member)
                tmp.write_bytes(data)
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
