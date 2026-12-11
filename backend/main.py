"""SemioVis — FastAPI application entry point."""

import sys
from contextlib import asynccontextmanager
from pathlib import Path

import hmac

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from api.routes import upload, representational, interactive, compositional, dashboard, report
from config import settings
from core.image_utils import InvalidImageId, purge_old_files

# Add C++ build directory to Python path ONLY if USE_CPP_CORE env is set
# (disabled by default to avoid OpenCV library conflicts with pip packages)
import os
if os.environ.get("USE_CPP_CORE", "").lower() in ("1", "true", "yes"):
    _cpp_build = Path(__file__).parent / "cpp" / "build"
    if _cpp_build.exists() and str(_cpp_build) not in sys.path:
        sys.path.insert(0, str(_cpp_build))


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Start serving immediately; load C++ core and ML models in background."""
    import threading

    # Remove uploads and reports left over from earlier sessions.
    for d in (settings.upload_dir, settings.report_dir):
        purge_old_files(d, settings.retention_hours)

    # Initialise state — everything loads in background so uvicorn binds ASAP
    app.state.cpp_core = None
    app.state.local_models = None
    app.state.models_loading = True
    app.state.core_loading = True

    def _load_all():
        # 1. Load C++ shared library or Python fallback
        try:
            import semiovis_core
            app.state.cpp_core = semiovis_core
            print("C++ core loaded: semiovis_core", flush=True)
        except (ImportError, OSError) as e:
            print(f"C++ core not available ({e}) — using Python fallback", flush=True)
            from core import python_fallback
            app.state.cpp_core = python_fallback
        finally:
            app.state.core_loading = False

        # 2. Load ML models
        from models.download_models import ensure_models
        from core.local_models import LocalModels
        try:
            ensure_models()
            local_models = LocalModels()
            local_models.load()
            app.state.local_models = local_models
            print("Local ML models loaded", flush=True)
        except Exception as e:
            print(f"WARNING: Could not load local ML models ({e})", flush=True)
        finally:
            app.state.models_loading = False

    threading.Thread(target=_load_all, daemon=True).start()
    print("Server starting (core + models loading in background)...", flush=True)

    yield


app = FastAPI(
    title="SemioVis API",
    description="Semiotic image analysis based on Kress & van Leeuwen (2006)",
    version="1.0.0",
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
            return JSONResponse(
                {"detail": "Analysis engines are still loading, retry shortly"},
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
async def health():
    """Lightweight readiness probe — no OpenAPI overhead."""
    return {
        "status": "ok",
        "core_ready": not getattr(app.state, "core_loading", True),
        "models_ready": not getattr(app.state, "models_loading", True),
    }

app.include_router(upload.router, prefix="/api")
app.include_router(representational.router, prefix="/api/analyse")
app.include_router(interactive.router, prefix="/api/analyse")
app.include_router(compositional.router, prefix="/api/analyse")
app.include_router(dashboard.router, prefix="/api/analyse")
app.include_router(report.router, prefix="/api")


# --- Settings endpoint: receive API keys from frontend ---
from pydantic import BaseModel as _BM

class _ApiKeysPayload(_BM):
    gemini: str = ""
    openai: str = ""
    mistral: str = ""

@app.post("/api/settings/keys")
async def update_api_keys(payload: _ApiKeysPayload):
    """Receive API keys from the frontend Settings panel."""
    from core.vision_api import set_api_keys
    set_api_keys(payload.model_dump())
    return {"status": "ok"}


if __name__ == "__main__":
    import multiprocessing

    import uvicorn

    multiprocessing.freeze_support()  # required for frozen (PyInstaller) builds on Windows
    uvicorn.run(app, host=settings.api_host, port=settings.api_port, log_level="info")
