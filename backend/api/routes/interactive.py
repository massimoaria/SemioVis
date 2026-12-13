"""POST /api/analyse/interactive — Interactive analysis.

Implements Kress & van Leeuwen (2006), Chapters 4-5.
Ch. 4: Representation and interaction (contact, social distance, attitude, power).
Ch. 5: Modality — designing models of reality (8-scale modality profile).
"""

import numpy as np
from fastapi import APIRouter, Request, HTTPException
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel

from api.models.common import ApiBackend, CodingOrientation, ImageDescription, ImageId

from api.models.interactive import (
    InteractiveResult,
    FaceAnalysis,
    ModalityProfile,
)
from api.deps import get_models
from core import vision
from core.heuristics import interactive as hi
from core.i18n import current as current_language, tr
from core.image_utils import load_image, to_grayscale, image_to_base64

router = APIRouter()


class InteractiveRequest(BaseModel):
    image_id: ImageId
    api_backend: ApiBackend = "local"
    coding_orientation: CodingOrientation = "naturalistic"
    image_description: ImageDescription = ""


def _compute_modality_score(profile: dict, orientation: str = "naturalistic") -> float:
    """Compute modality score relative to coding orientation.

    Kress & van Leeuwen, 2006, pp.160-175, Fig. 5.5 (p.166).
    """
    markers = [
        profile["colour_saturation"],
        profile["colour_differentiation"],
        profile["colour_modulation"],
        profile["contextualization"],
        profile["representation"],
        profile["depth"],
        profile["illumination"],
        profile["brightness"],
    ]

    if orientation == "naturalistic":
        # Highest modality at moderate values (~0.6-0.7, photographic norm)
        return max(0.0, min(1.0,
            1.0 - np.mean([abs(m - 0.65) for m in markers]) / 0.65
        ))
    elif orientation == "sensory":
        # High values = high modality (maximal sensory impact)
        return float(np.mean(markers))
    elif orientation == "technological":
        # Low colour/texture = high modality (functional effectiveness)
        return float(1.0 - np.mean(markers))
    elif orientation == "abstract":
        # Reduction = high modality
        return float(1.0 - np.mean([
            profile["colour_saturation"],
            profile["contextualization"],
            profile["representation"],
            profile["depth"],
        ]))
    return float(np.mean(markers))


def _compute(image_id: str, coding_orientation: str, models) -> dict:
    """CPU-bound part of the analysis; runs in a worker thread."""
    img_rgb = load_image(image_id)

    img_gray = to_grayscale(img_rgb)
    # 1. Detect faces and persons
    raw_faces = models.detect_faces(img_rgb) if models else []
    raw_persons = models.detect_persons(img_rgb) if models else []

    # 2. Match faces to persons for body-based social distance (pp.124-128)
    face_to_person = hi.match_faces_to_persons(raw_faces, raw_persons)

    # 3. Build face analysis results
    faces_out = []
    for face in raw_faces:
        person = face_to_person.get(face["face_id"])
        person_bbox = person["bbox"] if person else None
        shot = (hi.shot_from_body(person_bbox, person.get("keypoints")) if person
                else hi.shot_from_face(face["face_bbox"]))

        faces_out.append(FaceAnalysis(
            face_id=face["face_id"],
            face_bbox=tuple(round(x, 4) for x in face["face_bbox"]),
            person_bbox=tuple(round(x, 4) for x in person_bbox) if person_bbox else None,
            gaze_type=face.get("gaze_type", "offer"),
            pan_angle=round(face.get("pan_angle", 0), 2),
            tilt_angle=round(face.get("tilt_angle", 0), 2),
            roll_angle=round(face.get("roll_angle", 0), 2),
            social_distance=hi.social_distance(shot),
            shot_type=shot,
            emotions=face.get("emotions", {}),
        ))

    main_shot = None
    if faces_out:
        main_shot = max(faces_out, key=lambda f: f.face_bbox[3] - f.face_bbox[1]).shot_type
    elif raw_persons:
        mp = hi.main_person(raw_persons)
        main_shot = hi.shot_from_body(mp["bbox"], mp.get("keypoints"))

    # 4. Camera angles: convergence of verticals, body/face orientation
    lines = vision.detect_vectors(img_gray, min_line_length=40.0)
    vp_result = vision.estimate_vanishing_point(img_gray)
    aspect = img_rgb.shape[1] / img_rgb.shape[0]
    vertical_angle = hi.vertical_angle(lines, raw_faces, [p["bbox"] for p in raw_persons], aspect)
    horizontal_angle = hi.horizontal_angle(hi.main_person(raw_persons), raw_faces, vp_result, aspect)

    # Power relation from vertical angle (p.140)
    power_map = {
        "high": "viewer_power",
        "eye_level": "equality",
        "low": "subject_power",
    }
    power_relation = power_map[vertical_angle]

    # Involvement from horizontal angle (p.136)
    involvement = "high" if horizontal_angle == "frontal" else "low"

    # 5. Modality profile (8 scales)
    modality_cues = vision.compute_modality_cues(img_rgb)
    modality_score = _compute_modality_score(modality_cues, coding_orientation)

    modality_profile = ModalityProfile(
        colour_saturation=round(modality_cues["colour_saturation"], 4),
        colour_differentiation=round(modality_cues["colour_differentiation"], 4),
        colour_modulation=round(modality_cues["colour_modulation"], 4),
        contextualization=round(modality_cues["contextualization"], 4),
        representation=round(modality_cues["representation"], 4),
        depth=round(modality_cues["depth"], 4),
        illumination=round(modality_cues["illumination"], 4),
        brightness=round(modality_cues["brightness"], 4),
    )

    # 6. Vanishing point for response
    vp_out = None
    if vp_result.get("vp_x") is not None and not isinstance(vp_result["vp_x"], type(None)):
        vp_x = vp_result["vp_x"]
        vp_y = vp_result["vp_y"]
        if isinstance(vp_x, (int, float)) and isinstance(vp_y, (int, float)):
            vp_out = (round(float(vp_x), 4), round(float(vp_y), 4))

    return {
        "img_b64": image_to_base64(img_rgb),
        "faces_out": faces_out,
        "vertical_angle": vertical_angle,
        "horizontal_angle": horizontal_angle,
        "power_relation": power_relation,
        "involvement": involvement,
        "modality_cues": modality_cues,
        "modality_score": modality_score,
        "modality_profile": modality_profile,
        "vp_out": vp_out,
        "main_shot": main_shot,
    }


@router.post("/interactive", response_model=InteractiveResult)
async def analyse_interactive(req: InteractiveRequest, request: Request):
    """Analyse interactive meaning: gaze, social distance, modality, perspective."""
    try:
        c = await run_in_threadpool(
            _compute, req.image_id, req.coding_orientation, get_models(request)
        )
    except FileNotFoundError:
        raise HTTPException(404, tr("err.image_not_found", image_id=req.image_id))

    faces_out = c["faces_out"]
    vertical_angle, horizontal_angle = c["vertical_angle"], c["horizontal_angle"]
    power_relation, involvement = c["power_relation"], c["involvement"]
    modality_cues, modality_score = c["modality_cues"], c["modality_score"]
    modality_profile, vp_out = c["modality_profile"], c["vp_out"]

    # 7. Generate interpretation
    from core.interpretation import interpret_with_engine
    lang = current_language()

    interp_data = {
        "faces": [
            {
                "gaze_type": f.gaze_type,
                "social_distance": f.social_distance,
                "shot_type": f.shot_type,
                "emotions": dict(sorted(f.emotions.items(), key=lambda x: -x[1])[:3]),
            }
            for f in faces_out
        ],
        "vertical_angle": vertical_angle,
        "horizontal_angle": horizontal_angle,
        "power_relation": power_relation,
        "involvement": involvement,
        "modality_score": round(modality_score, 3),
        "coding_orientation": req.coding_orientation,
        "modality_profile": modality_cues,
        "vanishing_point": vp_out,
    }
    interpretation, engine = await interpret_with_engine(
        "interactive", interp_data, c["img_b64"],
        image_description=req.image_description,
        language=lang,
    )

    return InteractiveResult(
        faces=faces_out,
        vertical_angle=vertical_angle,
        horizontal_angle=horizontal_angle,
        power_relation=power_relation,
        involvement=involvement,
        modality_profile=modality_profile,
        coding_orientation=req.coding_orientation,
        modality_score=round(modality_score, 4),
        vanishing_point=vp_out,
        main_shot_type=c["main_shot"],
        main_social_distance=hi.social_distance(c["main_shot"]) if c["main_shot"] else None,
        interpretation=interpretation,
        interpretation_engine=engine,
        interpretation_language=lang,
    )
