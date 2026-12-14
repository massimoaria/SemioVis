"""Local language model: status, first-run download, removal."""

from typing import Literal

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel

router = APIRouter(prefix="/llm", tags=["local-llm"])


class DownloadRequest(BaseModel):
    variant: Literal["qwen3.5-4b", "qwen3.5-2b"]


def _rt(request: Request):
    return request.app.state.llm_runtime


@router.get("/status")
async def llm_status(request: Request) -> dict:
    return _rt(request).status()


@router.post("/download")
async def llm_download(req: DownloadRequest, request: Request) -> dict:
    """Download the chosen model (resumable) and start it when complete."""
    _rt(request).start_download(req.variant)
    return _rt(request).status()


@router.post("/cancel")
async def llm_cancel(request: Request) -> dict:
    _rt(request).cancel_download()
    return _rt(request).status()


@router.post("/remove")
async def llm_remove(req: DownloadRequest, request: Request) -> dict:
    """Delete a downloaded model from disk."""
    try:
        _rt(request).remove(req.variant)
    except RuntimeError as e:
        raise HTTPException(409, str(e)) from e
    return _rt(request).status()
