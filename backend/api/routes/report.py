"""POST /api/report — Report generation."""

from typing import Literal

from fastapi import APIRouter
from fastapi.responses import FileResponse
from pydantic import BaseModel

from api.models.common import ImageId
from core.report_generator import generate_report

router = APIRouter()

MEDIA_TYPES = {
    "pdf": "application/pdf",
    "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "html": "text/html",
}


class ReportRequest(BaseModel):
    image_id: ImageId
    analysis_results: dict
    format: Literal["pdf", "docx", "html"] = "pdf"


@router.post("/report")
async def create_report(req: ReportRequest):
    """Generate a PDF/DOCX/HTML report from analysis results."""
    output_path = await generate_report(
        image_id=req.image_id,
        results=req.analysis_results,
        format=req.format,
    )
    return FileResponse(
        path=str(output_path),
        media_type=MEDIA_TYPES[req.format],
        filename=output_path.name,
    )
