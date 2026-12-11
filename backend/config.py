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

    # Interpretation engine: "auto" (local model, then cloud keys, then rules),
    # "local_llm", "anthropic", "openai", "gemini", "mistral" or "rules".
    interpretation_llm: str = "auto"

    # Local vision-language model served by the llama-server sidecar
    # (OpenAI-compatible). Empty = not running; set by the desktop shell.
    local_llm_url: str = ""
    local_llm_model: str = "local"

    # Cloud model names (used only with the user's own key).
    anthropic_model: str = "claude-opus-5-5"
    openai_model: str = "gpt-4o"
    gemini_model: str = "gemini-2.5-flash"
    mistral_model: str = "mistral-small-latest"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8", "extra": "ignore"}

    @property
    def upload_dir(self) -> Path:
        return self.data_dir / "uploads"

    @property
    def report_dir(self) -> Path:
        return self.data_dir / "reports"


settings = Settings()
