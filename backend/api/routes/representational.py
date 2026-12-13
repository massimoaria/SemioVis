"""POST /api/analyse/representational — Representational analysis.

Implements Kress & van Leeuwen (2006), Chapters 2-3.
Ch. 2: Narrative representations (vectors, actors, goals, processes).
Ch. 3: Conceptual representations (classificational, analytical, symbolic).
"""


from fastapi import APIRouter, Request, HTTPException
from fastapi.concurrency import run_in_threadpool
from typing import Literal, Optional

from pydantic import BaseModel, Field

from api.models.common import ApiBackend, ImageDescription, ImageId

from api.models.representational import (
    RepresentationalResult,
    Vector,
    Participant,
)
from api.deps import get_models
from core import vision
from core.heuristics import representational as hr
from core.i18n import current as current_language, tr
from core.image_utils import load_image, to_grayscale, image_to_base64

router = APIRouter()


class RepresentationalRequest(BaseModel):
    image_id: ImageId
    api_backend: ApiBackend = "local"
    image_description: ImageDescription = ""


def _compute(image_id: str, models) -> dict:
    """CPU-bound part of the analysis; runs in a worker thread."""
    img_rgb = load_image(image_id)
    img_gray = to_grayscale(img_rgb)
    aspect = img_rgb.shape[1] / img_rgb.shape[0]

    raw_participants = models.detect_objects(img_rgb) if models else []
    persons = models.detect_persons(img_rgb) if models else []
    faces = models.detect_faces(img_rgb) if models else []
    boxes = [p["bbox"] for p in raw_participants]
    labels = [p["label"] for p in raw_participants]

    # Vectors: diagonal lines, extended arms, eyelines (Ch. 2)
    vectors = hr.line_vectors(vision.detect_vectors(img_gray, min_line_length=40.0))
    for person in persons:
        vectors += hr.limb_vectors(person, hr.owner_of(person["bbox"], boxes), aspect)
    for face in faces:
        gv = hr.gaze_vector(face, hr.face_owner(face["face_bbox"], boxes, labels), aspect)
        if gv:
            vectors.append(gv)
    hr.link_vectors(vectors, boxes, [p["is_human"] or p["is_animal"] for p in raw_participants])
    structure = hr.classify(vectors, raw_participants)

    participants = [
        Participant(
            label=p["label"],
            confidence=round(p["confidence"], 3),
            bbox=tuple(round(x, 4) for x in p["bbox"]),
            is_human=p.get("is_human", False),
            is_animal=p.get("is_animal", False),
            roles=structure["roles"][i],
        )
        for i, p in enumerate(raw_participants)
    ]
    vectors_out = [Vector(**{**v, **{k: round(v[k], 4) for k in ("x1", "y1", "x2", "y2")}})
                   for v in vectors]
    return {
        "img_b64": image_to_base64(img_rgb),
        "vectors": vectors_out,
        "participants": participants,
        "faces": faces,
        "structure_type": structure["structure_type"],
        "narrative_subtype": structure["narrative_subtype"],
        "conceptual_subtype": structure["conceptual_subtype"],
    }


def _dominant_direction(vectors: list[Vector]) -> str:
    """Direction carrying the most vector strength."""
    if not vectors:
        return "none"
    counts = {"horizontal": 0.0, "vertical": 0.0, "diagonal": 0.0}
    for v in vectors:
        counts[v.direction] += v.strength
    return max(counts, key=counts.get)


@router.post("/representational", response_model=RepresentationalResult)
async def analyse_representational(req: RepresentationalRequest, request: Request):
    """Analyse representational meaning: narrative/conceptual structure, vectors, participants."""
    try:
        c = await run_in_threadpool(_compute, req.image_id, get_models(request))
    except FileNotFoundError:
        raise HTTPException(404, tr("err.image_not_found", image_id=req.image_id))

    vectors, participants, faces = c["vectors"], c["participants"], c["faces"]
    structure_type = c["structure_type"]
    narrative_subtype, conceptual_subtype = c["narrative_subtype"], c["conceptual_subtype"]

    # 5. Dominant direction
    dom_dir = _dominant_direction(vectors)

    # 6. Generate interpretation
    from core.interpretation import interpret_with_engine
    lang = current_language()

    # Vectors that realise a process: arms, eyelines, lines joining participants
    process = [v for v in vectors if v.source != "line" or v.to_participant is not None]
    interp_data = {
        "structure_type": structure_type,
        "narrative_subtype": narrative_subtype,
        "conceptual_subtype": conceptual_subtype,
        "vector_count": len(process),
        "diagonal_lines": len(vectors) - len(process),
        "dominant_direction": dom_dir,
        "participants": [
            {"label": p.label, "is_human": p.is_human, "bbox": list(p.bbox), "roles": p.roles}
            for p in participants
        ],
        "process_vectors": [
            {"source": v.source, "from": v.from_participant, "to": v.to_participant}
            for v in process
        ],
        "faces_detected": len(faces),
    }
    interpretation, engine = await interpret_with_engine(
        "representational", interp_data, c["img_b64"],
        image_description=req.image_description,
        language=lang,
    )

    return RepresentationalResult(
        structure_type=structure_type,
        narrative_subtype=narrative_subtype,
        conceptual_subtype=conceptual_subtype,
        vectors=vectors,
        participants=participants,
        vector_count=len(vectors),
        dominant_direction=dom_dir,
        interpretation=interpretation,
        interpretation_engine=engine,
        interpretation_language=lang,
    )


class ReclassifyRequest(BaseModel):
    """Participants and vectors as edited by the analyst."""
    participants: list[Participant] = Field(max_length=500)
    vectors: list[Vector] = Field(max_length=5000)


class ReclassifyResult(BaseModel):
    structure_type: Literal["narrative", "conceptual"]
    narrative_subtype: Optional[str] = None
    conceptual_subtype: Optional[str] = None
    roles: list[list[str]]
    dominant_direction: str


@router.post("/representational/reclassify", response_model=ReclassifyResult)
async def reclassify(req: ReclassifyRequest):
    """Structure and roles for an edited set of participants and vectors.

    Applies the same rules as the automatic analysis (core.heuristics.
    representational.classify) to the analyst's version, so drawing a vector
    from one participant to another makes it transactional, and so on.
    Roles the analyst set by hand are kept.
    """
    n = len(req.participants)
    vectors = []
    for v in req.vectors:
        d = v.model_dump()
        for k in ("from_participant", "to_participant"):
            if d[k] is not None and not 0 <= d[k] < n:
                raise HTTPException(422, f"{k} out of range: {d[k]}")
        vectors.append(d)
    parts = [p.model_dump() for p in req.participants]
    out = hr.classify(vectors, parts)
    roles = [p.roles if p.roles_by_analyst else out["roles"][i] for i, p in enumerate(req.participants)]
    return ReclassifyResult(
        structure_type=out["structure_type"],
        narrative_subtype=out["narrative_subtype"],
        conceptual_subtype=out["conceptual_subtype"],
        roles=roles,
        dominant_direction=_dominant_direction(req.vectors),
    )
