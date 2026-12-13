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
    from core.interpretation import interpret_with_engine
    # Large arrays carry no meaning for the text and would only fill the prompt.
    data = {k: v for k, v in req.data.items() if k not in ("saliency_map", "interpretation")}
    if req.analysis_type == "representational":
        data = _representational_features(data)
    text, engine = await interpret_with_engine(req.analysis_type, data,
                                               image_description=req.image_description)
    return {"interpretation": text, "engine": engine}


def _representational_features(data: dict) -> dict:
    """Same features as the analysis route: process vectors, not every edge.

    Vectors that realise a process are arms, eyelines and lines joining two
    participants; other diagonal lines are only counted.
    """
    vectors = data.pop("vectors", None)
    if not isinstance(vectors, list):
        return data
    process = [v for v in vectors if isinstance(v, dict)
               and (v.get("source") != "line" or v.get("to_participant") is not None)]
    data["vector_count"] = len(process)
    data["diagonal_lines"] = len(vectors) - len(process)
    data["process_vectors"] = [{"source": v.get("source"), "from": v.get("from_participant"),
                                "to": v.get("to_participant"), "drawn": bool(v.get("drawn"))}
                               for v in process]
    return data
