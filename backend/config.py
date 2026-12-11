"""Application settings via pydantic-settings."""

import tempfile
from pathlib import Path

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """SemioVis configuration. All values can be overridden via environment variables."""

    # App — bound to loopback only: the API is a local sidecar of the desktop app.
    app_env: str = "development"
    api_host: str = "127.0.0.1"
    api_port: int = 8000

    # Where uploads and reports are written. The desktop shell passes its
    # app-data directory; development falls back to the OS temp directory.
    data_dir: Path = Path(tempfile.gettempdir()) / "semiovis"

    # Shared secret set by the desktop shell (SEMIOVIS_TOKEN). When set, every
    # /api request must carry it in the X-SemioVis-Token header.
    semiovis_token: str = ""

    # Origins allowed to call the API from a browser context.
    allowed_origins: list[str] = [
        "tauri://localhost",
        "http://tauri.localhost",
        "https://tauri.localhost",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]

    # Hours after which uploaded images and generated reports are deleted.
    retention_hours: int = 24

    # Analysis defaults
    reading_direction: str = "ltr"
    coding_orientation: str = "naturalistic"
    saliency_method: str = "spectral"
    grid_size: str = "3x3"

    # LLM interpretation: "auto" (cascade), "openai", "gemini", "mistral", "local"
    interpretation_llm: str = "auto"

    # API keys (all optional)
    gemini_api_key: str = ""
    openai_api_key: str = ""
    mistral_api_key: str = ""

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8", "extra": "ignore"}

    @property
    def upload_dir(self) -> Path:
        return self.data_dir / "uploads"

    @property
    def report_dir(self) -> Path:
        return self.data_dir / "reports"


settings = Settings()
