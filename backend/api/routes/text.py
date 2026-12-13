"""Image-text relations: which model engines can suggest, and the suggestion.

GET  /api/text/engines    engines that can answer now (empty: no suggestion)
POST /api/text/relations  a model's suggestion (core/text_relations.py)
"""

import logging

from fastapi import APIRouter, HTTPException
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel, Field

from api.models.common import ImageDescription, ImageId, Language
from core.i18n import tr
from core.image_utils import image_to_base64, load_image

logger = logging.getLogger(__name__)
router = APIRouter()


class RelationsRequest(BaseModel):
    image_id: ImageId
    text: str = Field("", max_length=4000, description="The verbal text found in the image")
    image_description: ImageDescription = ""
    language: Language | None = None  # language of "reason"; default: Settings


@router.get("/engines")
async def engines() -> dict:
    from core.interpretation import available_engines
    return {"engines": available_engines()}


@router.post("/relations")
async def relations(req: RelationsRequest) -> dict:
    from core.interpretation import available_engines, ask_models
    from core.text_relations import build_prompt, parse_answer

    if not available_engines():
        raise HTTPException(503, tr("err.no_model", req.language))
    try:
        img = await run_in_threadpool(load_image, req.image_id)
    except FileNotFoundError:
        raise HTTPException(404, tr("err.image_not_found", req.language, image_id=req.image_id))
    got = await ask_models(build_prompt(req.text, req.image_description, req.language),
                           image_to_base64(img))
    if got is None:
        raise HTTPException(502, tr("err.no_answer", req.language))
    answer, engine = got
    try:
        return {**parse_answer(answer), "engine": engine}
    except ValueError as e:  # includes json.JSONDecodeError
        logger.warning("Unusable relation suggestion from %s: %s", engine, e)
        raise HTTPException(502, tr("err.bad_answer", req.language))
