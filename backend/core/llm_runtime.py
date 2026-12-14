"""Local vision-language model: download on demand, run llama-server.

The desktop bundle ships the llama-server binary; the GGUF weights (2-3.4 GB)
are downloaded the first time the user enables local interpretation, with
resume and SHA-256 verification. The backend then starts llama-server on a
free loopback port and points core.interpretation at it.
"""

from __future__ import annotations

import ctypes
import hashlib
import json
import logging
import os
import socket
import subprocess
import sys
import threading
import time
from dataclasses import dataclass
from pathlib import Path

import httpx

from config import settings

logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class GgufFile:
    name: str
    url: str
    size: int
    sha256: str


@dataclass(frozen=True)
class Variant:
    id: str
    label: str
    min_ram_gb: int
    model: GgufFile
    mmproj: GgufFile

    @property
    def size(self) -> int:
        return self.model.size + self.mmproj.size


_HF = "https://huggingface.co"

# Both Qwen3.5 checkpoints are Apache-2.0.
VARIANTS: dict[str, Variant] = {
    "qwen3.5-4b": Variant(
        "qwen3.5-4b", "Qwen3.5 4B (best quality, 16 GB RAM recommended)", 16,
        GgufFile("Qwen3.5-4B-Q4_K_M.gguf",
                 f"{_HF}/ggml-org/Qwen3.5-4B-GGUF/resolve/main/Qwen3.5-4B-Q4_K_M.gguf",
                 3032091584,
                 "217002fa8008ef4fc6d548353a3aebef055a96e6ff8e0e2c0953ef8254a89c14"),
        GgufFile("mmproj-Qwen3.5-4B-Q8_0.gguf",
                 f"{_HF}/ggml-org/Qwen3.5-4B-GGUF/resolve/main/mmproj-Qwen3.5-4B-Q8_0.gguf",
                 366894560,
                 "5a5ba634d46f9888599963bfc52194eadf099e1efdbee46d71957d911cf62654"),
    ),
    "qwen3.5-2b": Variant(
        "qwen3.5-2b", "Qwen3.5 2B (faster, for 8 GB RAM)", 8,
        GgufFile("Qwen3.5-2B-Q4_K_M.gguf",
                 f"{_HF}/unsloth/Qwen3.5-2B-GGUF/resolve/main/Qwen3.5-2B-Q4_K_M.gguf",
                 1280835840,
                 "aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223"),
        GgufFile("mmproj-Qwen3.5-2B-F16.gguf",
                 f"{_HF}/unsloth/Qwen3.5-2B-GGUF/resolve/main/mmproj-F16.gguf",
                 668227264,
                 "7035e9cb8d7c6a9681d07eef9a364783e86ea4cd73faab2eabb4f43a101830c7"),
    ),
}


def total_ram_gb() -> float:
    """Physical memory in GB as makers state it, i.e. GiB (0 if unknown)."""
    try:
        if sys.platform == "win32":
            class MemStatus(ctypes.Structure):
                _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                            ("ullTotalPhys", ctypes.c_ulonglong),
                            ("ullAvailPhys", ctypes.c_ulonglong),
                            ("ullTotalPageFile", ctypes.c_ulonglong),
                            ("ullAvailPageFile", ctypes.c_ulonglong),
                            ("ullTotalVirtual", ctypes.c_ulonglong),
                            ("ullAvailVirtual", ctypes.c_ulonglong),
                            ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]
            st = MemStatus()
            st.dwLength = ctypes.sizeof(MemStatus)
            ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(st))  # type: ignore[attr-defined]
            return st.ullTotalPhys / 2**30
        return os.sysconf("SC_PAGE_SIZE") * os.sysconf("SC_PHYS_PAGES") / 2**30
    except (OSError, ValueError, AttributeError):
        return 0.0


def recommended_variant() -> str:
    """The 4B model on a 16 GB computer or larger (implementation choice). One GB of
    slack: Windows reports a little less than the installed memory (hardware reserve)."""
    need = VARIANTS["qwen3.5-4b"].min_ram_gb - 1
    return "qwen3.5-4b" if total_ram_gb() >= need else "qwen3.5-2b"


def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 22), b""):
            h.update(chunk)
    return h.hexdigest()


def _free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


class LlmRuntime:
    """Owns the GGUF downloads and the llama-server child process."""

    def __init__(self) -> None:
        self.dir = settings.llm_path
        self._lock = threading.Lock()
        self._proc: subprocess.Popen | None = None
        self._download: dict | None = None  # {"variant", "done", "total", "error", "cancel"}
        self.state = "idle"  # idle | downloading | starting | ready | error
        self.error = ""

    # ----- persisted choice -----

    @property
    def _choice_file(self) -> Path:
        return self.dir / "selected.json"

    def selected(self) -> str | None:
        try:
            v = json.loads(self._choice_file.read_text())["variant"]
            return v if v in VARIANTS else None
        except (OSError, ValueError, KeyError):
            return None

    def _installed(self, v: Variant) -> bool:
        return all((self.dir / f.name).is_file() and (self.dir / f.name).stat().st_size == f.size
                   for f in (v.model, v.mmproj))

    # ----- status -----

    def status(self) -> dict:
        dl = self._download
        return {
            "state": self.state,
            "error": self.error,
            "server_available": bool(settings.llama_server_path)
                                and Path(settings.llama_server_path).is_file(),
            "selected": self.selected(),
            "recommended": recommended_variant(),
            "ram_gb": round(total_ram_gb(), 1),
            "variants": [{"id": v.id, "label": v.label, "size": v.size,
                          "installed": self._installed(v)} for v in VARIANTS.values()],
            "download": None if not dl else {
                k: dl[k] for k in ("variant", "done", "total", "error")},
        }

    # ----- download -----

    def start_download(self, variant_id: str) -> None:
        if variant_id not in VARIANTS:
            raise ValueError(f"Unknown model {variant_id!r}")
        with self._lock:
            if self.state == "downloading":
                return
            self.state, self.error = "downloading", ""
            v = VARIANTS[variant_id]
            self._download = {"variant": v.id, "done": 0, "total": v.size,
                              "error": "", "cancel": False}
        threading.Thread(target=self._download_worker, args=(v,), daemon=True).start()

    def cancel_download(self) -> None:
        if self._download:
            self._download["cancel"] = True

    def _download_worker(self, v: Variant) -> None:
        dl = self._download
        assert dl is not None
        self.dir.mkdir(parents=True, exist_ok=True)
        try:
            base = 0
            for f in (v.model, v.mmproj):
                self._fetch(f, dl, base)
                base += f.size
            self._choice_file.write_text(json.dumps({"variant": v.id}))
            self.state = "idle"
            self.start()
        except Exception as e:  # noqa: BLE001 - surfaced to the UI
            logger.warning("Model download failed: %s", e)
            dl["error"] = str(e)
            self.state, self.error = "error", f"Download failed: {e}"

    def _fetch(self, f: GgufFile, dl: dict, base: int) -> None:
        dest = self.dir / f.name
        if dest.is_file() and dest.stat().st_size == f.size:
            dl["done"] = base + f.size
            return
        part = dest.with_suffix(dest.suffix + ".part")
        have = part.stat().st_size if part.exists() else 0
        headers = {"Range": f"bytes={have}-"} if have else {}
        with httpx.stream("GET", f.url, headers=headers, follow_redirects=True,
                          timeout=httpx.Timeout(30.0, read=120.0)) as r:
            if have and r.status_code != 206:  # server ignored the range: restart
                have = 0
            r.raise_for_status()
            with part.open("ab" if have else "wb") as out:
                for chunk in r.iter_bytes(1 << 20):
                    if dl["cancel"]:
                        raise RuntimeError("cancelled")
                    out.write(chunk)
                    have += len(chunk)
                    dl["done"] = base + have
        if _sha256(part) != f.sha256:
            part.unlink(missing_ok=True)
            raise ValueError(f"{f.name}: checksum mismatch")
        part.replace(dest)

    # ----- removal -----

    def remove(self, variant_id: str) -> None:
        """Delete a downloaded model (weights, projector, partial files) to free disk space.

        If it is the model in use, llama-server is stopped first and another installed
        model, if any, becomes the one in use; otherwise no local model is selected.
        """
        if variant_id not in VARIANTS:
            raise ValueError(f"Unknown model {variant_id!r}")
        if self.state == "downloading":
            raise RuntimeError("A model is downloading; cancel it before removing a model.")
        v = VARIANTS[variant_id]
        in_use = self.selected() == variant_id
        if in_use:
            self.stop()
        for f in (v.model, v.mmproj):
            for path in (self.dir / f.name, self.dir / (f.name + ".part")):
                path.unlink(missing_ok=True)
        if self.state == "error":
            self.state, self.error = "idle", ""
        if in_use:
            other = next((o for o in VARIANTS.values() if o.id != variant_id and self._installed(o)), None)
            if other:
                self._choice_file.write_text(json.dumps({"variant": other.id}))
                self.start()
            else:
                self._choice_file.unlink(missing_ok=True)
        logger.info("Removed local model %s", variant_id)

    # ----- llama-server -----

    def start(self) -> None:
        """Start llama-server for the selected model, if everything is in place."""
        vid = self.selected()
        server = settings.llama_server_path
        if not vid or not server or not Path(server).is_file():
            return
        v = VARIANTS[vid]
        if not self._installed(v):
            return
        self.stop()
        port = _free_port()
        cmd = [server, "--host", "127.0.0.1", "--port", str(port),
               "-m", str(self.dir / v.model.name), "--mmproj", str(self.dir / v.mmproj.name),
               "-c", "8192", "-ngl", "99", "--alias", "local", "--no-webui"]
        flags = 0x08000000 if sys.platform == "win32" else 0  # CREATE_NO_WINDOW
        log = (settings.data_dir / "llama-server.log").open("ab")
        logger.info("Starting llama-server on port %d with %s", port, v.id)
        self.state, self.error = "starting", ""
        self._proc = subprocess.Popen(cmd, stdout=log, stderr=log, stdin=subprocess.DEVNULL,
                                      creationflags=flags)
        threading.Thread(target=self._wait_ready, args=(port, self._proc), daemon=True).start()

    def _wait_ready(self, port: int, proc: subprocess.Popen) -> None:
        url = f"http://127.0.0.1:{port}"
        deadline = time.monotonic() + 300
        while time.monotonic() < deadline:
            if proc.poll() is not None:
                self.state, self.error = "error", "llama-server exited; see llama-server.log"
                return
            try:
                if httpx.get(f"{url}/health", timeout=2).status_code == 200:
                    settings.local_llm_url = url
                    self.state = "ready"
                    logger.info("llama-server ready at %s", url)
                    return
            except httpx.HTTPError:
                pass
            time.sleep(1)
        self.state, self.error = "error", "llama-server did not become ready"

    def stop(self) -> None:
        proc, self._proc = self._proc, None
        settings.local_llm_url = ""
        if proc and proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
        if self.state in ("ready", "starting"):
            self.state = "idle"
