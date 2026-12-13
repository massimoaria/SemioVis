"""POST /api/interpret — rewrite the interpretation from (corrected) results.

The analyst can confirm or change any classification in the workspace; the
interpretation is then regenerated from the corrected data, without running
the image analysis again.
"""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, Field

from api.models.common import ImageDescription, Language

router = APIRouter()


class InterpretRequest(BaseModel):
    analysis_type: Literal["representational", "interactive", "compositional"]
    data: dict = Field(..., description="The analysis result, with the analyst's corrections")
    image_description: ImageDescription = ""
    # Language to write in; None: the language set in Settings.
    language: Language | None = None


@router.post("/interpret")
async def interpret(req: InterpretRequest) -> dict:
    from core.i18n import resolve
    from core.interpretation import interpret_with_engine, interpretation_features
    lang = resolve(req.language)
    # Large arrays carry no meaning for the text and would only fill the prompt.
    data = interpretation_features(req.analysis_type, req.data)
    text, engine = await interpret_with_engine(req.analysis_type, data,
                                               image_description=req.image_description,
                                               language=lang)
    return {"interpretation": text, "engine": engine, "language": lang}
