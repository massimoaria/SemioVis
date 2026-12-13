"""SemioVis — FastAPI application entry point."""

import hmac
import logging
import threading
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from api.routes import (compositional, dashboard, interactive, interpret, llm, report,
                        representational, text, upload)
from config import settings
from core.image_utils import InvalidImageId, purge_old_files

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("semiovis")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Start serving immediately; load the ML models in the background."""
    # Remove uploads and reports left over from earlier sessions.
    for d in (settings.upload_dir, settings.report_dir):
        purge_old_files(d, settings.retention_hours)

    # Models load in a background thread so the server answers /health at once;
    # /api/analyse answers 503 until they are ready.
    app.state.local_models = None
    app.state.core_loading = False  # the image-processing core is plain numpy/OpenCV
    app.state.models_loading = True

    def _load_models():
        from core.local_models import LocalModels
        try:
            models = LocalModels()
            models.load()
            app.state.local_models = models
        except Exception:
            logger.exception("Could not load local models")
        finally:
            app.state.models_loading = False

    threading.Thread(target=_load_models, daemon=True).start()

    # Local language model: start llama-server if a model is already installed.
    from core.llm_runtime import LlmRuntime
    app.state.llm_runtime = LlmRuntime()
    threading.Thread(target=app.state.llm_runtime.start, daemon=True).start()

    yield

    app.state.llm_runtime.stop()


app = FastAPI(
    title="SemioVis API",
    description="Semiotic image analysis based on Kress & van Leeuwen's Reading Images",
    version="2.2.0",
    lifespan=lifespan,
)


@app.middleware("http")
async def guard_api(request: Request, call_next):
    """Authenticate API calls and refuse analyses until the engines are loaded.

    - When the desktop shell sets SEMIOVIS_TOKEN, every /api request must carry
      it in X-SemioVis-Token, so other local processes and web pages cannot
      drive the API (or overwrite the user's API keys).
    - /api/analyse/* answers 503 while the core and models are still loading,
      instead of silently returning empty detections.
    """
    path = request.url.path
    if path.startswith("/api") and request.method != "OPTIONS":
        token = settings.semiovis_token
        if token and not hmac.compare_digest(
            request.headers.get("x-semiovis-token", ""), token
        ):
            return JSONResponse({"detail": "Unauthorized"}, status_code=401)
        if path.startswith("/api/analyse") and (
            getattr(request.app.state, "core_loading", True)
            or getattr(request.app.state, "models_loading", True)
        ):
            from core.i18n import tr
            return JSONResponse(
                {"detail": tr("err.loading")},
                status_code=503,
                headers={"Retry-After": "2"},
            )
    return await call_next(request)


# Added after guard_api so it wraps it: CORS headers are present on 401/503 too.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-SemioVis-Token"],
)


@app.exception_handler(InvalidImageId)
async def invalid_image_id_handler(request: Request, exc: InvalidImageId):
    return JSONResponse({"detail": str(exc)}, status_code=422)


@app.get("/health")
@app.get("/api/health")  # same, behind the token, for the app's Models screen
async def health():
    """Lightweight readiness probe — no OpenAPI overhead."""
    models = getattr(app.state, "local_models", None)
    return {
        "status": "ok",
        "core_ready": not getattr(app.state, "core_loading", True),
        "models_ready": not getattr(app.state, "models_loading", True),
        "models": models.status if models else {},
    }

app.include_router(upload.router, prefix="/api")
app.include_router(representational.router, prefix="/api/analyse")
app.include_router(interactive.router, prefix="/api/analyse")
app.include_router(compositional.router, prefix="/api/analyse")
app.include_router(dashboard.router, prefix="/api/analyse")
app.include_router(report.router, prefix="/api")
app.include_router(llm.router, prefix="/api")
app.include_router(interpret.router, prefix="/api")
app.include_router(text.router, prefix="/api/text")


# --- Settings endpoint: receive API keys from frontend ---
from pydantic import BaseModel as _BM

from typing import Literal as _Lit


class _ApiKeysPayload(_BM):
    anthropic: str = ""
    gemini: str = ""
    openai: str = ""
    mistral: str = ""
    # Interpretation engine chosen in Settings; None keeps the current one.
    engine: _Lit["auto", "local_llm", "rules", "anthropic", "openai", "gemini", "mistral"] | None = None
    # Edition of Reading Images for terms and citations; None keeps the current one.
    edition: _Lit["2nd", "3rd"] | None = None
    # Language of interpretations, reports and messages; None keeps the current one.
    language: _Lit["en", "it", "fr", "es"] | None = None

@app.post("/api/settings/keys")
async def update_api_keys(payload: _ApiKeysPayload):
    """Receive API keys, the interpretation engine, edition and language from Settings."""
    from core.interpretation import set_api_keys
    set_api_keys(payload.model_dump(exclude={"engine", "edition", "language"}))
    if payload.engine:
        settings.interpretation_llm = payload.engine
    if payload.edition:
        settings.edition = payload.edition
    if payload.language:
        settings.language = payload.language
    return {"status": "ok", "engine": settings.interpretation_llm, "edition": settings.edition,
            "language": settings.language}


def serve() -> None:
    """Run the API. With API_PORT=0 the OS picks a free port, announced on stdout."""
    import uvicorn

    from core.runtime import announce_port, bind_socket, watch_parent

    sock = bind_socket(settings.api_host, settings.api_port)
    server = uvicorn.Server(uvicorn.Config(app, log_level="info"))

    def _shutdown():
        logger.info("Desktop shell is gone; shutting down")
        server.should_exit = True

    watch_parent(settings.parent_pid, _shutdown)
    announce_port(sock.getsockname()[1])
    server.run(sockets=[sock])


if __name__ == "__main__":
    import multiprocessing

    multiprocessing.freeze_support()  # required for frozen (PyInstaller) builds on Windows
    serve()
