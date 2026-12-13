"""Image-text relation suggestions: parsing, engine availability and the route
(no network, no real keys: HTTP is mocked)."""

import io
import json

import httpx
import numpy as np
import pytest
from fastapi.testclient import TestClient
from PIL import Image

from config import settings
from core import interpretation
from core.text_relations import BARTHES, LOGIC, STATUS, build_prompt, parse_answer
from main import app

client = TestClient(app)
GOOD = {"status": "image_subordinate", "logic": "extension", "barthes": "relay", "reason": "The text adds a date."}


@pytest.fixture(autouse=True)
def _no_keys(monkeypatch):
    for var in interpretation._ENV_KEYS.values():
        monkeypatch.delenv(var, raising=False)
    interpretation.set_api_keys({})
    monkeypatch.setattr(settings, "local_llm_url", "")
    monkeypatch.setattr(settings, "interpretation_llm", "auto")
    yield
    interpretation.set_api_keys({})


def _mock_http(monkeypatch, handler):
    real = httpx.AsyncClient

    def factory(*args, **kwargs):
        kwargs["transport"] = httpx.MockTransport(handler)
        return real(*args, **kwargs)

    monkeypatch.setattr(interpretation.httpx, "AsyncClient", factory)


def _chat(content):
    return lambda r: httpx.Response(200, json={"choices": [{"message": {"content": content}}]})


def test_parse_answer_accepts_fenced_json_and_rejects_values_outside_the_sets():
    assert parse_answer("```json\n" + json.dumps(GOOD) + "\n```") == GOOD
    assert parse_answer("Here: " + json.dumps({**GOOD, "status": "Equal_Independent"}))["status"] == "equal_independent"
    with pytest.raises(ValueError):
        parse_answer("no json here")
    with pytest.raises(ValueError):
        parse_answer(json.dumps({**GOOD, "logic": "illustration"}))
    with pytest.raises(ValueError):
        parse_answer("{not json}")


def test_prompt_lists_every_allowed_value():
    p = build_prompt("Saldi 50%", "a shop window")
    for v in (*STATUS, *LOGIC, *BARTHES):
        assert f'"{v}"' in p
    assert "Saldi 50%" in p and "a shop window" in p


def test_available_engines_follow_settings_and_keys(monkeypatch):
    assert interpretation.available_engines() == []
    interpretation.set_api_keys({"openai": "sk-test"})
    assert interpretation.available_engines() == ["openai"]
    monkeypatch.setattr(settings, "local_llm_url", "http://127.0.0.1:9")
    assert interpretation.available_engines() == ["local_llm", "openai"]
    assert interpretation.available_engines("rules") == []


@pytest.fixture
def image_id():
    buf = io.BytesIO()
    Image.fromarray(np.full((64, 64, 3), 200, np.uint8)).save(buf, format="PNG")
    r = client.post("/api/upload", files={"file": ("t.png", buf.getvalue(), "image/png")})
    assert r.status_code == 200, r.text
    return r.json()["image_id"]


def test_route_without_any_model_says_so(image_id):
    assert client.get("/api/text/engines").json() == {"engines": []}
    r = client.post("/api/text/relations", json={"image_id": image_id, "text": "Saldi"})
    assert r.status_code == 503


def test_route_returns_a_checked_suggestion(monkeypatch, image_id):
    interpretation.set_api_keys({"openai": "sk-test"})
    _mock_http(monkeypatch, _chat(json.dumps(GOOD)))
    r = client.post("/api/text/relations", json={"image_id": image_id, "text": "Saldi"})
    assert r.status_code == 200
    assert r.json() == {**GOOD, "engine": "openai"}


def test_route_rejects_an_answer_outside_the_sets(monkeypatch, image_id):
    interpretation.set_api_keys({"openai": "sk-test"})
    _mock_http(monkeypatch, _chat('{"status": "equal", "logic": "extension", "barthes": "relay"}'))
    r = client.post("/api/text/relations", json={"image_id": image_id, "text": "Saldi"})
    assert r.status_code == 502
