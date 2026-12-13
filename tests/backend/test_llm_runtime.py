"""Tests for the local-LLM runtime: status, resumable verified downloads."""

import contextlib
import hashlib

import httpx
import pytest

from config import settings
from core import llm_runtime
from core.llm_runtime import GgufFile, LlmRuntime


@pytest.fixture
def rt(tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "llm_dir", tmp_path)
    monkeypatch.setattr(settings, "llama_server_path", "")
    return LlmRuntime()


def test_status_without_server(rt):
    st = rt.status()
    assert st["server_available"] is False
    assert st["selected"] is None
    assert {v["id"] for v in st["variants"]} == set(llm_runtime.VARIANTS)
    assert not any(v["installed"] for v in st["variants"])


def test_unknown_variant_rejected(rt):
    with pytest.raises(ValueError):
        rt.start_download("nope")


def _fake_stream(payload: bytes, seen: list):
    @contextlib.contextmanager
    def stream(method, url, headers=None, **kw):
        seen.append(headers or {})
        start = int(headers["Range"].split("=")[1].rstrip("-")) if headers else 0
        status = 206 if headers else 200
        yield httpx.Response(status, content=payload[start:],
                             request=httpx.Request(method, url))
    return stream


def test_fetch_resumes_and_verifies(rt, monkeypatch):
    payload = b"0123456789" * 1000
    f = GgufFile("m.gguf", "https://example.invalid/m.gguf", len(payload),
                 hashlib.sha256(payload).hexdigest())
    (rt.dir / "m.gguf.part").write_bytes(payload[:4000])  # interrupted earlier
    seen: list = []
    monkeypatch.setattr(llm_runtime.httpx, "stream", _fake_stream(payload, seen))
    dl = {"done": 0, "cancel": False}
    rt._fetch(f, dl, base=0)
    assert seen == [{"Range": "bytes=4000-"}]
    assert (rt.dir / "m.gguf").read_bytes() == payload
    assert dl["done"] == len(payload)


def test_fetch_rejects_bad_checksum(rt, monkeypatch):
    payload = b"abc" * 100
    f = GgufFile("m.gguf", "https://example.invalid/m.gguf", len(payload), "0" * 64)
    monkeypatch.setattr(llm_runtime.httpx, "stream", _fake_stream(payload, []))
    with pytest.raises(ValueError, match="checksum"):
        rt._fetch(f, {"done": 0, "cancel": False}, base=0)
    assert not (rt.dir / "m.gguf").exists()
    assert not (rt.dir / "m.gguf.part").exists()


@pytest.mark.parametrize("ram,variant", [(8.0, "qwen3.5-2b"), (15.7, "qwen3.5-4b"),
                                         (16.0, "qwen3.5-4b"), (14.0, "qwen3.5-2b")])
def test_recommended_variant_follows_the_label(monkeypatch, ram, variant):
    """The 4B label says 16 GB: a 16 GB computer gets it, even if it reports a little less."""
    from core import llm_runtime
    monkeypatch.setattr(llm_runtime, "total_ram_gb", lambda: ram)
    assert llm_runtime.recommended_variant() == variant
