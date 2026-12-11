#!/usr/bin/env python3
"""Fetch the pinned llama.cpp release and keep only llama-server and its libraries.

Output: desktop/bin/llama/  (bundled by Tauri as a resource)

macOS arm64 uses the Metal build; Windows x64 the Vulkan build, which falls
back to the CPU when no Vulkan driver is present. Symlinks are replaced by
copies because Tauri cannot bundle symlinks.
"""

from __future__ import annotations

import hashlib
import platform
import re
import shutil
import sys
import tarfile
import tempfile
import urllib.request
import zipfile
from pathlib import Path

TAG = "b13132"
ASSETS = {
    ("Darwin", "arm64"): (f"llama-{TAG}-bin-macos-arm64.tar.gz",
                          "32af61fb235f2cced4a291977c425926884e6f2dc59bdd72017fa8285cabe7db"),
    ("Windows", "AMD64"): (f"llama-{TAG}-bin-win-vulkan-x64.zip",
                           "19059082b3e4d7bc300a0283c15238fb0e3050d366195a4d1248df429b3c33fa"),
}
OUT = Path(__file__).resolve().parents[1] / "bin" / "llama"


def keep(name: str) -> bool:
    """llama-server, the shared libraries, and the licence files."""
    if name in ("llama-server", "llama-server.exe") or name.startswith("LICENSE"):
        return True
    if not name.endswith((".dylib", ".dll")):
        return False
    # Other tools' implementation libraries are not needed by the server.
    return "-impl" not in name or "llama-server-impl" in name


def main() -> int:
    key = (platform.system(), platform.machine())
    if key not in ASSETS:
        print(f"No llama.cpp build configured for {key}", file=sys.stderr)
        return 1
    asset, digest = ASSETS[key]
    url = f"https://github.com/ggml-org/llama.cpp/releases/download/{TAG}/{asset}"

    with tempfile.TemporaryDirectory() as tmp:
        archive = Path(tmp) / asset
        print(f"Downloading {url}")
        urllib.request.urlretrieve(url, archive)
        if hashlib.sha256(archive.read_bytes()).hexdigest() != digest:
            print("SHA-256 mismatch", file=sys.stderr)
            return 1
        src = Path(tmp) / "x"
        if asset.endswith(".zip"):
            with zipfile.ZipFile(archive) as zf:
                zf.extractall(src)
        else:
            with tarfile.open(archive) as tf:
                tf.extractall(src, filter="data")

        shutil.rmtree(OUT, ignore_errors=True)
        OUT.mkdir(parents=True)
        # macOS ships libX.dylib -> libX.1.dylib -> libX.1.2.0.dylib; binaries
        # load the libX.1.dylib name, so keep one copy under that name only.
        files = [p for p in src.rglob("*") if p.is_file() or p.is_symlink()]
        aliases: dict[Path, list[str]] = {}
        for f in files:
            if keep(f.name):
                aliases.setdefault(f.resolve(), []).append(f.name)
        for real, names in aliases.items():
            major = [n for n in names if re.fullmatch(r"[^.]+\.\d+\.dylib", n)]
            name = major[0] if major else min(names, key=len)
            shutil.copyfile(real, OUT / name)
            shutil.copymode(real, OUT / name)

    server = OUT / ("llama-server.exe" if key[0] == "Windows" else "llama-server")
    if not server.is_file():
        print("llama-server missing from the archive", file=sys.stderr)
        return 1
    size = sum(p.stat().st_size for p in OUT.iterdir()) / 1e6
    print(f"llama.cpp {TAG}: {len(list(OUT.iterdir()))} files, {size:.0f} MB in {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
