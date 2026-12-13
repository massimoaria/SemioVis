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

    def test_compositional_has_colour_profile_and_materiality(self, uploaded_image):
        data = client.post("/api/analyse/compositional", json={"image_id": uploaded_image}).json()
        prof = data["colour_profile"]
        for k in ("value", "saturation", "modulation", "differentiation", "luminosity"):
            assert 0 <= prof[k] <= 1
        assert data["materiality"]["technology"] in ("hand", "recording", "synthesizing")
        assert data["materiality"]["cues"]
        assert "value" in data["color_palette"][0]["features"]

    def test_compositional_has_verbal_text(self, uploaded_image):
        v = client.post("/api/analyse/compositional", json={"image_id": uploaded_image}).json()["verbal_text"]
        assert set(v) >= {"available", "has_text", "blocks", "text_share", "ideal_real", "framing"}
        if not v["has_text"]:
            assert v["ideal_real"] is None and v["framing"] is None
        for b in v["blocks"]:
            assert all(0.0 <= x <= 1.0 for x in b["bbox"]) and b["text"]

    @pytest.mark.parametrize("edition,expected", [("2nd", "circular"), ("3rd", "centre_margin")])
    def test_circular_composition_only_in_second_edition(self, uploaded_image, monkeypatch,
                                                          edition, expected):
        from api.routes import compositional as route
        from config import settings
        monkeypatch.setattr(settings, "edition", edition)
        monkeypatch.setattr(route.hc, "classify_composition", lambda *a, **k: {
            "composition_type": "centred", "centred_subtype": "circular",
            "polarization_axes": None, "has_triptych": False, "triptych_orientation": None})
        data = client.post("/api/analyse/compositional", json={"image_id": uploaded_image}).json()
        assert data["centred_subtype"] == expected
        assert data["dominant_structure"] == expected

    def test_saliency_method_used_is_reported(self, uploaded_image):
        """Without the learned model the spectral residual is used, and the result says so."""
        data = client.post("/api/analyse/compositional",
                           json={"image_id": uploaded_image, "saliency_method": "itti"}).json()
        assert data["saliency_method"] == "itti"
        data = client.post("/api/analyse/compositional",
                           json={"image_id": uploaded_image, "saliency_method": "learned"}).json()
        has_unisal = getattr(getattr(app.state, "local_models", None), "_saliency", None) is not None
        assert data["saliency_method"] == ("learned" if has_unisal else "spectral")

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


class TestReportFigures:
    @pytest.fixture
    def results(self, uploaded_image):
        out = {m: client.post(f"/api/analyse/{m}", json={"image_id": uploaded_image}).json()
               for m in ("representational", "interactive", "compositional")}
        out["analyst_review"] = {"changed": [{"field": "mat.surface", "value": "paper"}], "confirmed": []}
        return out

    def test_figures_are_drawn(self, uploaded_image, results):
        from core.image_utils import load_image
        from core.report_figures import build_figures
        figs = build_figures(load_image(uploaded_image), results)
        assert {"compositional", "composition_diagram", "interactive_diagram", "colour_strip"} <= set(figs)
        assert figs["composition_diagram"][:4] == b"\x89PNG"
        assert figs["compositional"][:2] == b"\xff\xd8"

    def test_diagrams_without_the_image(self, results):
        from core.report_figures import build_figures
        figs = build_figures(None, results)
        assert "composition_diagram" in figs and "compositional" not in figs

    @pytest.mark.parametrize("fmt", ["pdf", "docx", "html"])
    def test_report_has_figures_and_colour_section(self, uploaded_image, results, fmt):
        resp = client.post("/api/report", json={
            "image_id": uploaded_image, "analysis_results": results, "format": fmt})
        assert resp.status_code == 200
        if fmt == "html":
            assert resp.text.count("<figure>") >= 3
            assert "Colour and materiality" in resp.text
            assert "Surface: paper (set by the analyst)." in resp.text
            assert "data:image/jpeg;base64," in resp.text

    @pytest.mark.parametrize("fmt", ["pdf", "docx", "html"])
    def test_report_has_verbal_text_section(self, uploaded_image, results, fmt):
        results = {**results, "compositional": {**results["compositional"], "verbal_text": {
            "available": True, "has_text": True, "text_share": 0.08,
            "blocks": [{"bbox": [0.1, 0.7, 0.5, 0.8], "quad": [[0.1, 0.7], [0.5, 0.7], [0.5, 0.8], [0.1, 0.8]],
                        "text": "Città di <Napoli>", "confidence": 0.99, "det_score": 0.9}],
            "ideal_real": "image_ideal_text_real", "given_new": "none", "framing": "integrated", "salience": "image"}},
            "analyst_review": {"changed": [{"field": "txt.framing", "value": "integrated"},
                                           {"field": "txt.status", "value": "equal_complementary"},
                                           {"field": "txt.suggested_by", "value": "local_llm"}],
                               "confirmed": ["txt.ideal_real"]}}
        resp = client.post("/api/report", json={
            "image_id": uploaded_image, "analysis_results": results, "format": fmt})
        assert resp.status_code == 200
        if fmt == "html":
            assert "Verbal text and image" in resp.text
            assert "Città di &lt;Napoli&gt;" in resp.text
            assert "Ideal–Real: the picture is Ideal (top), the text Real (bottom) (confirmed by the analyst)." in resp.text
            assert "integrated, the text set over the picture (set by the analyst)" in resp.text
            assert "Status: equal, complementary." in resp.text
            assert "Suggested by the local model and accepted by the analyst." in resp.text
            assert "Martinec, R., &amp; Salway, A. (2005)" in resp.text

    def test_verbal_lines_empty_without_text_or_coding(self, results):
        from core.report_generator import verbal_lines
        none = {**results, "compositional": {**results["compositional"], "verbal_text": {
            "available": True, "has_text": False, "blocks": [], "text_share": 0.0}}}
        assert verbal_lines(none) == ([], [])

    def test_colour_rows_follow_the_edition(self, monkeypatch):
        from config import settings
        from core.report_generator import colour_rows
        comp = {"colour_profile": {"value": 0.5, "saturation": 0.2, "purity": None, "modulation": 0.1,
                                   "differentiation": 0.3, "hue": None, "luminosity": 0.0}}
        monkeypatch.setattr(settings, "edition", "2nd")
        assert [r[0] for r in colour_rows(comp)][-1] == "Hue"
        monkeypatch.setattr(settings, "edition", "3rd")
        rows = colour_rows(comp)
        assert rows[-1][0] == "Luminosity" and rows[2][1] == "n/a"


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
    assert r.json()["engine"] == "rules"


def test_settings_sets_interpretation_engine(monkeypatch):
    from config import settings
    monkeypatch.setattr(settings, "interpretation_llm", "auto")
    r = client.post("/api/settings/keys", json={"engine": "rules"})
    assert r.json()["engine"] == "rules" and settings.interpretation_llm == "rules"
    assert client.post("/api/settings/keys", json={"engine": "bogus"}).status_code == 422
    assert client.post("/api/settings/keys", json={}).json()["engine"] == "rules"


class TestReclassify:
    URL = "/api/analyse/representational/reclassify"
    P = {"label": "person", "confidence": 1.0, "is_human": True, "is_animal": False}

    def vec(self, src, a, b):
        return {"x1": 0.2, "y1": 0.5, "x2": 0.8, "y2": 0.5, "angle": 0, "strength": 1,
                "direction": "horizontal", "source": src, "drawn": True,
                "from_participant": a, "to_participant": b}

    def parts(self):
        return [{**self.P, "bbox": [0.0, 0.2, 0.3, 0.9]}, {**self.P, "bbox": [0.7, 0.2, 1.0, 0.9]}]

    def test_drawn_action_vector_makes_it_transactional(self):
        r = client.post(self.URL, json={"participants": self.parts(), "vectors": [self.vec("limb", 0, 1)]})
        assert r.status_code == 200
        body = r.json()
        assert (body["structure_type"], body["narrative_subtype"]) == ("narrative", "transactional")
        assert body["roles"] == [["Actor"], ["Goal"]]

    def test_drawn_eyeline_makes_it_reactional_and_keeps_roles_set_by_hand(self):
        parts = self.parts()
        parts[1] |= {"roles": ["Carrier"], "roles_by_analyst": True}
        r = client.post(self.URL, json={"participants": parts, "vectors": [self.vec("gaze", 0, 1)]}).json()
        assert r["narrative_subtype"] == "reactional"
        assert r["roles"] == [["Reacter"], ["Carrier"]]

    def test_no_vectors_is_conceptual(self):
        r = client.post(self.URL, json={"participants": self.parts(), "vectors": []}).json()
        assert r["structure_type"] == "conceptual"

    def test_rejects_links_to_missing_participants(self):
        r = client.post(self.URL, json={"participants": self.parts(), "vectors": [self.vec("limb", 0, 5)]})
        assert r.status_code == 422


def test_settings_sets_edition():
    from config import settings
    old = settings.edition
    try:
        r = client.post("/api/settings/keys", json={"edition": "2nd"})
        assert r.json()["edition"] == "2nd" and settings.edition == "2nd"
        assert client.post("/api/settings/keys", json={"edition": "4th"}).status_code == 422
    finally:
        settings.edition = old


def test_interpret_counts_only_process_vectors(monkeypatch):
    from config import settings
    monkeypatch.setattr(settings, "interpretation_llm", "rules")
    line = {"x1": 0, "y1": 0, "x2": 1, "y2": 1, "angle": 45, "strength": 1, "direction": "diagonal", "source": "line"}
    arm = {**line, "source": "limb", "from_participant": 0, "to_participant": 1}
    r = client.post("/api/interpret", json={"analysis_type": "representational", "data": {
        "structure_type": "narrative", "narrative_subtype": "transactional",
        "participants": [{"label": "a"}, {"label": "b"}], "vectors": [line] * 5 + [arm]}})
    assert "1 action vector" in r.json()["interpretation"]
