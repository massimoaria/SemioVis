"""POST /api/interpret — rewrite the interpretation from (corrected) results.

The analyst can confirm or change any classification in the workspace; the
interpretation is then regenerated from the corrected data, without running
the image analysis again.
"""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, Field

from api.models.common import ImageDescription

router = APIRouter()


class InterpretRequest(BaseModel):
    analysis_type: Literal["representational", "interactive", "compositional"]
    data: dict = Field(..., description="The analysis result, with the analyst's corrections")
    image_description: ImageDescription = ""


@router.post("/interpret")
async def interpret(req: InterpretRequest) -> dict:
    from core.interpretation import generate_interpretation
    # Large arrays carry no meaning for the text and would only fill the prompt.
    data = {k: v for k, v in req.data.items() if k not in ("saliency_map", "interpretation")}
    text = await generate_interpretation(req.analysis_type, data,
                                         image_description=req.image_description)
    return {"interpretation": text}
