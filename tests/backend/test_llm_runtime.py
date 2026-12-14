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


def _install(rt, vid):
    v = llm_runtime.VARIANTS[vid]
    rt.dir.mkdir(parents=True, exist_ok=True)
    for f in (v.model, v.mmproj):
        with (rt.dir / f.name).open("wb") as out:
            out.truncate(f.size)  # sparse file of the expected size


def test_remove_deletes_the_files_and_the_choice(rt):
    _install(rt, "qwen3.5-2b")
    (rt.dir / "Qwen3.5-2B-Q4_K_M.gguf.part").write_bytes(b"x")
    rt._choice_file.write_text('{"variant": "qwen3.5-2b"}')
    rt.remove("qwen3.5-2b")
    assert not any(v["installed"] for v in rt.status()["variants"])
    assert rt.selected() is None
    assert not list(rt.dir.glob("*.gguf*"))


def test_remove_the_model_in_use_switches_to_the_other(rt):
    _install(rt, "qwen3.5-2b")
    _install(rt, "qwen3.5-4b")
    rt._choice_file.write_text('{"variant": "qwen3.5-4b"}')
    rt.remove("qwen3.5-4b")
    assert rt.selected() == "qwen3.5-2b"
    installed = {v["id"]: v["installed"] for v in rt.status()["variants"]}
    assert installed == {"qwen3.5-4b": False, "qwen3.5-2b": True}


def test_remove_another_model_keeps_the_choice(rt):
    _install(rt, "qwen3.5-2b")
    _install(rt, "qwen3.5-4b")
    rt._choice_file.write_text('{"variant": "qwen3.5-4b"}')
    rt.remove("qwen3.5-2b")
    assert rt.selected() == "qwen3.5-4b"


def test_remove_refused_while_downloading(rt):
    rt.state = "downloading"
    with pytest.raises(RuntimeError):
        rt.remove("qwen3.5-2b")
    with pytest.raises(ValueError):
        LlmRuntime().remove("nope")
