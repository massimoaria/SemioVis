#!/usr/bin/env python3
"""Smoke-test the frozen backend exactly as the desktop shell starts it.

Starts desktop/bin/semiovis_api with API_PORT=0 and a token, reads the port
it announces, waits until every model has loaded, then uploads a synthetic
image and runs all three analyses. Exit code 0 means the bundle works.
"""

from __future__ import annotations

import io
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.request
import uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BIN = ROOT / "desktop" / "bin"
EXE = BIN / "semiovis_api" / ("semiovis_api.exe" if sys.platform == "win32" else "semiovis_api")
LLAMA = BIN / "llama" / ("llama-server.exe" if sys.platform == "win32" else "llama-server")
TOKEN = uuid.uuid4().hex


def request(port: int, path: str, body: bytes | None = None, ctype: str = "application/json"):
    req = urllib.request.Request(f"http://127.0.0.1:{port}{path}", data=body,
                                 headers={"X-SemioVis-Token": TOKEN, "Content-Type": ctype})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def png_bytes() -> bytes:
    """A small synthetic PNG built without third-party packages."""
    import struct
    import zlib
    w, h = 320, 240
    raw = bytearray()
    for y in range(h):
        raw.append(0)  # PNG filter type "none" for this row
        for x in range(w):
            inside = 100 < x < 220 and 60 < y < 180
            raw += bytes((255, 255, 255) if inside else (x * 255 // w, y * 255 // h, 90))

    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + tag + data + struct.pack(
            ">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(bytes(raw))) + chunk(b"IEND", b""))


def multipart(field: str, filename: str, data: bytes) -> tuple[bytes, str]:
    boundary = uuid.uuid4().hex
    body = io.BytesIO()
    body.write(f"--{boundary}\r\nContent-Disposition: form-data; name=\"{field}\"; "
               f"filename=\"{filename}\"\r\nContent-Type: image/png\r\n\r\n".encode())
    body.write(data)
    body.write(f"\r\n--{boundary}--\r\n".encode())
    return body.getvalue(), f"multipart/form-data; boundary={boundary}"


def main() -> int:
    if not EXE.is_file():
        print(f"Missing {EXE}", file=sys.stderr)
        return 1
    data_dir = tempfile.mkdtemp(prefix="semiovis-smoke-")
    # No cloud calls from a test: drop any API keys and use rule-based text.
    env = {k: v for k, v in os.environ.items() if not k.endswith("_API_KEY")}
    env.update(API_PORT="0", SEMIOVIS_TOKEN=TOKEN, DATA_DIR=data_dir,
               INTERPRETATION_LLM="rules")
    if LLAMA.is_file():
        env["LLAMA_SERVER_PATH"] = str(LLAMA)
    t0 = time.monotonic()
    proc = subprocess.Popen([str(EXE)], env=env, cwd=data_dir, stdout=subprocess.PIPE, text=True)
    try:
        port = None
        for line in proc.stdout:  # type: ignore[union-attr]
            if line.startswith("SEMIOVIS_PORT="):
                port = int(line.split("=", 1)[1])
                break
        if port is None:
            print("Backend exited without announcing a port", file=sys.stderr)
            return 1
        print(f"port {port} after {time.monotonic() - t0:.1f}s")

        deadline = time.monotonic() + 120
        while True:
            try:
                health = request(port, "/health")
                if health["models_ready"]:
                    break
            except OSError:
                pass
            if time.monotonic() > deadline:
                print("Models did not load in time", file=sys.stderr)
                return 1
            time.sleep(0.5)
        print(f"models {health['models']} after {time.monotonic() - t0:.1f}s")
        optional = {"saliency"}   # learned saliency ships only when exported
        if not all(v for k, v in health["models"].items() if k not in optional):
            print("Some models failed to load", file=sys.stderr)
            return 1

        body, ctype = multipart("file", "smoke.png", png_bytes())
        image_id = request(port, "/api/upload", body, ctype)["image_id"]
        for kind in ("representational", "interactive", "compositional"):
            t = time.monotonic()
            payload = json.dumps({"image_id": image_id}).encode()
            result = request(port, f"/api/analyse/{kind}", payload)
            print(f"{kind}: ok ({time.monotonic() - t:.1f}s, "
                  f"interpretation {len(result.get('interpretation', ''))} chars)")

        llm = request(port, "/api/llm/status")
        print(f"llm: server_available={llm['server_available']} recommended={llm['recommended']}")
        if LLAMA.is_file() and not llm["server_available"]:
            print("llama-server bundled but not seen by the backend", file=sys.stderr)
            return 1
        print("SMOKE TEST PASSED")
        return 0
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            proc.kill()


if __name__ == "__main__":
    sys.exit(main())
