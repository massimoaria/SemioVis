"""Tests for the interpretation dispatcher (no network: HTTP is mocked)."""

import asyncio
import json

import httpx
import pytest

from config import settings
from core import interpretation


def _run(coro):
    return asyncio.run(coro)


@pytest.fixture(autouse=True)
def _no_keys(monkeypatch):
    for var in interpretation._ENV_KEYS.values():
        monkeypatch.delenv(var, raising=False)
    interpretation.set_api_keys({})
    monkeypatch.setattr(settings, "local_llm_url", "")


def _mock_http(monkeypatch, handler):
    real = httpx.AsyncClient

    def factory(*args, **kwargs):
        kwargs["transport"] = httpx.MockTransport(handler)
        return real(*args, **kwargs)

    monkeypatch.setattr(interpretation.httpx, "AsyncClient", factory)


DATA = {"structure_type": "narrative", "narrative_subtype": "transactional",
        "vector_count": 3, "participants": []}


def test_rules_engine_skips_llms(monkeypatch):
    _mock_http(monkeypatch, lambda r: pytest.fail("no HTTP call expected"))
    text = _run(interpretation.generate_interpretation("representational", DATA,
                                                       preferred_llm="rules"))
    assert "transactional" in text.lower()


def test_auto_without_engines_falls_back_to_rules():
    text = _run(interpretation.generate_interpretation("representational", DATA,
                                                       preferred_llm="auto"))
    assert "transactional" in text.lower()


def test_engine_used_is_reported(monkeypatch):
    """The engine named is the one that wrote the text: rules when the chosen one fails."""
    _, engine = _run(interpretation.interpret_with_engine("representational", DATA,
                                                          preferred_llm="anthropic"))
    assert engine == "rules"
    _mock_http(monkeypatch, lambda r: httpx.Response(
        200, json={"choices": [{"message": {"content": "LOCAL TEXT"}}]}))
    monkeypatch.setattr(settings, "local_llm_url", "http://127.0.0.1:9999/")
    text, engine = _run(interpretation.interpret_with_engine("representational", DATA,
                                                             preferred_llm="auto"))
    assert (text, engine) == ("LOCAL TEXT", "local_llm")


def test_local_llm_request_shape(monkeypatch):
    seen = {}

    def handler(request: httpx.Request):
        seen["url"] = str(request.url)
        seen["body"] = json.loads(request.content)
        seen["auth"] = request.headers.get("authorization")
        return httpx.Response(200, json={"choices": [{"message": {"content": "LOCAL TEXT"}}]})

    _mock_http(monkeypatch, handler)
    monkeypatch.setattr(settings, "local_llm_url", "http://127.0.0.1:9999/")
    text = _run(interpretation.generate_interpretation("representational", DATA,
                                                       img_base64="QUJD", preferred_llm="auto"))
    assert text == "LOCAL TEXT"
    assert seen["url"] == "http://127.0.0.1:9999/v1/chat/completions"
    assert seen["auth"] is None
    content = seen["body"]["messages"][0]["content"]
    assert content[0]["image_url"]["url"].startswith("data:image/jpeg;base64,QUJD")
    assert seen["body"]["chat_template_kwargs"] == {"enable_thinking": False}


def test_failed_engine_falls_through_and_logs(monkeypatch, caplog):
    _mock_http(monkeypatch, lambda r: httpx.Response(500))
    monkeypatch.setattr(settings, "local_llm_url", "http://127.0.0.1:9999")
    with caplog.at_level("WARNING"):
        text = _run(interpretation.generate_interpretation("representational", DATA))
    assert "transactional" in text.lower()
    assert "local_llm" in caplog.text and "500" in caplog.text


def test_gemini_key_goes_in_header_not_url(monkeypatch):
    seen = {}

    def handler(request: httpx.Request):
        seen["url"] = str(request.url)
        seen["key"] = request.headers.get("x-goog-api-key")
        return httpx.Response(200, json={"candidates": [{"content": {"parts": [{"text": "G"}]}}]})

    _mock_http(monkeypatch, handler)
    interpretation.set_api_keys({"gemini": "SECRET"})
    text = _run(interpretation.generate_interpretation("representational", DATA,
                                                       preferred_llm="gemini"))
    assert text == "G"
    assert seen["key"] == "SECRET"
    assert "SECRET" not in seen["url"]

