#!/usr/bin/env python3
"""Freeze the FastAPI backend with PyInstaller (onedir) for the desktop bundle.

Run with the backend's Python environment (it must have PyInstaller):

    python desktop/build-scripts/bundle_backend.py

Output: desktop/bin/semiovis_api/semiovis_api[.exe] with the ONNX models in
_internal/models. Symlinks are replaced by copies (Tauri cannot bundle them).
"""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BACKEND = ROOT / "backend"
MODELS = BACKEND / "models"
DIST = ROOT / "desktop" / "bin"
WORK = ROOT / "desktop" / "build-scripts" / "build"
REQUIRED_MODELS = ("yolox_s.onnx", "rtmo_s.onnx", "face_detection_yunet.onnx",
                   "emotion-ferplus-8.onnx", "midas_v21_small_256.onnx",
                   "ppocrv6_det_small.onnx", "ppocrv6_rec_small.onnx")
OPTIONAL_MODELS = ("unisal_salicon.onnx",)   # learned saliency, see models/README.md


def resolve_symlinks(root: Path) -> None:
    """Replace symlinks with copies: Tauri cannot bundle symlinks.

    On macOS PyInstaller links top-level library names, which the extensions
    load, to the wheel's own copies (e.g. cv2/.dylibs); both paths are used,
    so this costs ~80 MB uncompressed (much less in the DMG)."""
    root = root.resolve()
    for link in [p for p in root.rglob("*") if p.is_symlink()]:
        target = link.resolve()
        link.unlink()
        if target.is_dir():
            shutil.copytree(target, link)
        elif target.exists():
            shutil.copy2(target, link)


def main() -> int:
    missing = [m for m in REQUIRED_MODELS if not (MODELS / m).is_file()]
    if missing:
        print(f"Missing models {missing}: run backend/models/download_models.py", file=sys.stderr)
        return 1

    sep = os.pathsep  # PyInstaller's SRC<sep>DEST separator
    cmd = [
        sys.executable, "-m", "PyInstaller", str(BACKEND / "main.py"),
        "--name", "semiovis_api", "--onedir", "--noconfirm", "--clean",
        "--paths", str(BACKEND),
        # Modules imported lazily (inside functions or threads).
        "--collect-submodules", "api", "--collect-submodules", "core",
        "--collect-submodules", "uvicorn",
        "--collect-data", "reportlab", "--collect-data", "docx",
        "--exclude-module", "tkinter",
        *[a for m in REQUIRED_MODELS + tuple(o for o in OPTIONAL_MODELS if (MODELS / o).is_file())
          for a in ("--add-data", f"{MODELS / m}{sep}models")],
        "--add-data", f"{MODELS / 'licenses'}{sep}models/licenses",
        "--distpath", str(DIST), "--workpath", str(WORK), "--specpath", str(WORK),
    ]
    print("Running PyInstaller ...")
    if subprocess.run(cmd, cwd=BACKEND).returncode != 0:
        return 1

    out = DIST / "semiovis_api"
    resolve_symlinks(out)
    binary = out / ("semiovis_api.exe" if sys.platform == "win32" else "semiovis_api")
    if not binary.is_file():
        print(f"Binary not found: {binary}", file=sys.stderr)
        return 1
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file()) / 1e6
    print(f"Backend bundle: {out} ({size:.0f} MB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
