"""Tests for FastAPI API routes."""

import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

# Add backend to path
sys.path.insert(0, str(Path(__file__).parent.parent.parent / "backend"))

from main import app

client = TestClient(app)


@pytest.fixture(scope="module", autouse=True)
def running_app():
    """Run the app lifespan and wait until the analysis engines are loaded."""
    import time

    with client:
        deadline = time.time() + 120
        while time.time() < deadline:
            h = client.get("/health").json()
            if h["core_ready"] and h["models_ready"]:
                break
            time.sleep(0.2)
        yield


@pytest.fixture(scope="module")
def uploaded_image():
    """Upload a test image and return the image_id."""
    import cv2
    import numpy as np

    img = np.zeros((200, 300, 3), dtype=np.uint8)
    for y in range(200):
        img[y, :] = [int(200 - y * 0.8), int(100 + y * 0.3), int(50 + y * 0.5)]
    cv2.rectangle(img, (50, 30), (250, 170), (255, 200, 100), -1)
    cv2.circle(img, (150, 100), 40, (50, 50, 200), -1)

    path = "/tmp/semiovis_test_image.jpg"
    cv2.imwrite(path, img)

    with open(path, "rb") as f:
        response = client.post("/api/upload", files={"file": ("test.jpg", f, "image/jpeg")})

    assert response.status_code == 200
    data = response.json()
    assert "image_id" in data
    return data["image_id"]


class TestUpload:
    def test_upload_success(self):
        import cv2
        import numpy as np

        img = np.zeros((50, 50, 3), dtype=np.uint8)
        path = "/tmp/semiovis_upload_test.jpg"
        cv2.imwrite(path, img)

        with open(path, "rb") as f:
            resp = client.post("/api/upload", files={"file": ("test.jpg", f, "image/jpeg")})
        assert resp.status_code == 200
        data = resp.json()
        assert data["width"] == 50
        assert data["height"] == 50
        assert len(data["thumbnail_base64"]) > 0

    def test_upload_rejects_non_image(self):
        from io import BytesIO

        resp = client.post(
            "/api/upload",
            files={"file": ("test.txt", BytesIO(b"hello"), "text/plain")},
        )
        assert resp.status_code == 415

    def test_upload_rejects_disguised_non_image(self):
        """The format comes from the bytes, not the declared type or extension."""
        from io import BytesIO

        resp = client.post(
            "/api/upload",
            files={"file": ("photo.jpg", BytesIO(b"<html>not an image</html>"), "image/jpeg")},
        )
        assert resp.status_code == 415

    def test_upload_response_hides_server_path(self, uploaded_image):
        import cv2
        import numpy as np

        ok, buf = cv2.imencode(".png", np.zeros((10, 10, 3), np.uint8))
        resp = client.post("/api/upload", files={"file": ("x.png", buf.tobytes(), "image/png")})
        assert resp.status_code == 200
        assert "file_path" not in resp.json()
        assert resp.json()["format"] == "PNG"


class TestValidation:
    @pytest.mark.parametrize("bad_id", ["*", "../../etc/passwd", "abc", ""])
    def test_rejects_malformed_image_id(self, bad_id):
        resp = client.post("/api/analyse/compositional", json={"image_id": bad_id})
        assert resp.status_code == 422

    @pytest.mark.parametrize(
        "field,value",
        [("grid_size", "0x3"), ("grid_size", "abc"), ("reading_direction", "up"),
         ("saliency_method", "magic")],
    )
    def test_rejects_invalid_compositional_options(self, uploaded_image, field, value):
        resp = client.post(
            "/api/analyse/compositional", json={"image_id": uploaded_image, field: value}
        )
        assert resp.status_code == 422

    def test_rejects_invalid_coding_orientation(self, uploaded_image):
        resp = client.post(
            "/api/analyse/interactive",
            json={"image_id": uploaded_image, "coding_orientation": "cubist"},
        )
        assert resp.status_code == 422

    def test_rejects_unknown_report_format(self, uploaded_image):
        resp = client.post(
            "/api/report",
            json={"image_id": uploaded_image, "analysis_results": {}, "format": "exe"},
        )
        assert resp.status_code == 422


class TestSecurity:
    def test_cors_rejects_foreign_origin(self):
        resp = client.options(
            "/api/upload",
            headers={"Origin": "https://evil.example", "Access-Control-Request-Method": "POST"},
        )
        assert resp.headers.get("access-control-allow-origin") is None

    def test_cors_allows_tauri_origin(self):
        resp = client.options(
            "/api/upload",
            headers={"Origin": "tauri://localhost", "Access-Control-Request-Method": "POST"},
        )
        assert resp.headers.get("access-control-allow-origin") == "tauri://localhost"

    def test_token_required_when_configured(self, monkeypatch):
        from config import settings

        monkeypatch.setattr(settings, "semiovis_token", "s3cret")
        assert client.post("/api/settings/keys", json={}).status_code == 401
        ok = client.post("/api/settings/keys", json={}, headers={"X-SemioVis-Token": "s3cret"})
        assert ok.status_code == 200
        assert client.get("/health").status_code == 200  # health stays open

    def test_analysis_refused_while_loading(self, uploaded_image):
        app.state.models_loading = True
        try:
            resp = client.post("/api/analyse/compositional", json={"image_id": uploaded_image})
            assert resp.status_code == 503
        finally:
            app.state.models_loading = False


class TestCompositional:
    def test_compositional_analysis(self, uploaded_image):
        resp = client.post(
            "/api/analyse/compositional",
            json={
                "image_id": uploaded_image,
                "saliency_method": "spectral",
                "grid_size": "3x3",
                "reading_direction": "ltr",
            },
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["composition_type"] in ("centred", "polarized")
        assert len(data["zones"]) == 9
        assert len(data["color_palette"]) > 0
        assert "disconnection_score" in data["framing"]
        assert data["reading_path"]["path_shape"] in (
            "linear_lr", "linear_tb", "circular", "spiral", "z_pattern", "irregular"
        )

    def test_compositional_2x2_grid(self, uploaded_image):
        resp = client.post(
            "/api/analyse/compositional",
            json={"image_id": uploaded_image, "grid_size": "2x2"},
        )
        assert resp.status_code == 200
        assert len(resp.json()["zones"]) == 4

    def test_compositional_rtl(self, uploaded_image):
        resp = client.post(
            "/api/analyse/compositional",
            json={"image_id": uploaded_image, "reading_direction": "rtl"},
        )
        assert resp.status_code == 200
        zones = resp.json()["zones"]
        # In RTL, left column should be "New", right should be "Given"
        left_zones = [z for z in zones if "left" in z["position_label"]]
        for z in left_zones:
            if z["semiotic_label"]:
                assert "New" in z["semiotic_label"] or "Margin" in z["semiotic_label"]

    def test_compositional_missing_image(self):
        resp = client.post(
            "/api/analyse/compositional",
            json={"image_id": "00000000-0000-4000-8000-000000000000"},
        )
        assert resp.status_code == 404


class TestRepresentational:
    def test_representational_analysis(self, uploaded_image):
        resp = client.post(
            "/api/analyse/representational",
            json={"image_id": uploaded_image},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["structure_type"] in ("narrative", "conceptual")
        assert isinstance(data["vectors"], list)
        assert isinstance(data["participants"], list)
        assert data["vector_count"] >= 0
        assert len(data["interpretation"]) > 0


class TestInteractive:
    def test_interactive_analysis(self, uploaded_image):
        resp = client.post(
            "/api/analyse/interactive",
            json={"image_id": uploaded_image},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["vertical_angle"] in ("high", "eye_level", "low")
        assert data["horizontal_angle"] in ("frontal", "oblique")
        assert data["power_relation"] in ("viewer_power", "equality", "subject_power")
        assert 0.0 <= data["modality_score"] <= 1.0
        mp = data["modality_profile"]
        assert all(k in mp for k in (
            "colour_saturation", "colour_differentiation", "depth", "brightness"
        ))

    def test_interactive_coding_orientations(self, uploaded_image):
        for orientation in ("naturalistic", "sensory", "technological", "abstract"):
            resp = client.post(
                "/api/analyse/interactive",
                json={"image_id": uploaded_image, "coding_orientation": orientation},
            )
            assert resp.status_code == 200
            assert resp.json()["coding_orientation"] == orientation


class TestReport:
    def test_report_generation_pdf(self, uploaded_image):
        resp = client.post(
            "/api/report",
            json={
                "image_id": uploaded_image,
                "analysis_results": {
                    "representational": {"structure_type": "narrative", "interpretation": "Test"},
                },
                "format": "pdf",
            },
        )
        assert resp.status_code == 200
        assert resp.headers["content-type"] == "application/pdf"

    def test_report_generation_html(self, uploaded_image):
        resp = client.post(
            "/api/report",
            json={
                "image_id": uploaded_image,
                "analysis_results": {},
                "format": "html",
            },
        )
        assert resp.status_code == 200
        assert "text/html" in resp.headers["content-type"]


class TestAnalystReview:
    REVIEW = {
        "representational": {"structure_type": "conceptual", "conceptual_subtype": "analytical"},
        "analyst_review": {
            "changed": [{"field": "rep.structure", "value": "conceptual:analytical"},
                        {"field": "int.face.0.gaze", "value": "offer"}],
            "confirmed": ["comp.path"],
        },
    }

    def test_rows(self):
        from core.report_generator import review_rows
        assert review_rows(self.REVIEW) == [
            ["Representational structure", "conceptual · analytical", "changed by the analyst"],
            ["Gaze, face 1", "offer", "changed by the analyst"],
            ["Reading path", "automatic label", "confirmed by the analyst"],
        ]
        assert review_rows({}) == []

    @pytest.mark.parametrize("fmt", ["pdf", "docx", "html"])
    def test_every_format_includes_the_review(self, uploaded_image, fmt):
        resp = client.post("/api/report", json={
            "image_id": uploaded_image, "analysis_results": self.REVIEW, "format": fmt})
        assert resp.status_code == 200
        if fmt == "html":
            assert "Analyst review" in resp.text and "Gaze, face 1" in resp.text


class TestReportEscaping:
    HOSTILE = {
        "representational": {
            "structure_type": "narrative",
            "interpretation": "A < B & C <script>alert(1)</script>",
            "participants": [{"label": "<b>x</b> & y", "confidence": 0.5}],
        },
        "full_interpretation": "Tom & Jerry <i>unclosed",
    }

    def test_pdf_survives_markup_characters(self, uploaded_image):
        resp = client.post(
            "/api/report",
            json={"image_id": uploaded_image, "analysis_results": self.HOSTILE, "format": "pdf"},
        )
        assert resp.status_code == 200
        assert resp.content.startswith(b"%PDF")

    def test_html_escapes_untrusted_text(self, uploaded_image):
        resp = client.post(
            "/api/report",
            json={"image_id": uploaded_image, "analysis_results": self.HOSTILE, "format": "html"},
        )
        assert resp.status_code == 200
        assert "<script>alert(1)</script>" not in resp.text
        assert "&lt;script&gt;" in resp.text


def test_interpret_uses_corrected_data():
    r = client.post("/api/interpret", json={
        "analysis_type": "representational",
        "data": {"structure_type": "conceptual", "conceptual_subtype": "analytical",
                 "participants": [], "vector_count": 0},
    })
    assert r.status_code == 200
    assert "analytical" in r.json()["interpretation"].lower()


def test_settings_sets_interpretation_engine(monkeypatch):
    from config import settings
    monkeypatch.setattr(settings, "interpretation_llm", "auto")
    r = client.post("/api/settings/keys", json={"engine": "rules"})
    assert r.json()["engine"] == "rules" and settings.interpretation_llm == "rules"
    assert client.post("/api/settings/keys", json={"engine": "bogus"}).status_code == 422
    assert client.post("/api/settings/keys", json={}).json()["engine"] == "rules"
