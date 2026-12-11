"""Shared request helpers for the analysis routes."""

from fastapi import Request

from core.local_models import LocalModels


def get_models(request: Request) -> LocalModels | None:
    """The process-wide model registry (None if loading failed)."""
    return getattr(request.app.state, "local_models", None)
