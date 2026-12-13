"""POST /api/analyse/compositional — Compositional analysis.

Implements Kress & van Leeuwen (2006), Chapter 6: The meaning of composition.
Analyses information value, salience, framing, and reading path.
"""

import cv2
import numpy as np
from fastapi import APIRouter, Request, HTTPException
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel

from api.models.common import GridSize, ImageDescription, ImageId, ReadingDirection, SaliencyMethod

from api.models.compositional import (
    CompositionalResult,
    SpatialZone,
    ColorSwatch,
    FramingAnalysis,
    ReadingPath,
)
from api.deps import get_models
from core import vision
from core.heuristics import compositional as hc
from core.heuristics import colour as hcol
from core.heuristics import materiality as hmat
from core.heuristics import verbal as hv
from core.heuristics import representational as hr
from core.edition import current as current_edition
from core.i18n import current as current_language, tr
from core.image_utils import get_image_path, load_image, to_grayscale, image_to_base64

router = APIRouter()



class CompositionalRequest(BaseModel):
    image_id: ImageId
    saliency_method: SaliencyMethod = "spectral"
    grid_size: GridSize = "3x3"
    reading_direction: ReadingDirection = "ltr"
    image_description: ImageDescription = ""


def _parse_grid_size(grid_size: str) -> tuple[int, int]:
    """Parse '3x3' -> (n_rows, n_cols)."""
    parts = grid_size.lower().split("x")
    if len(parts) != 2:
        return 3, 3
    return int(parts[0]), int(parts[1])


def _assign_semiotic_labels(
    zones: list[dict],
    n_rows: int,
    n_cols: int,
    composition_type: str,
    reading_direction: str = "ltr",
) -> list[dict]:
    """Assign semiotic labels based on composition type and reading direction.

    Kress & van Leeuwen, 2006, pp.180-214.
    RTL cultures reverse Given/New (p.181, Fig. 6.3).
    """
    if reading_direction == "ltr":
        left_label, right_label = "Given", "New"
    else:
        left_label, right_label = "New", "Given"

    for zone in zones:
        col, row = zone["col"], zone["row"]
        labels = []

        if composition_type == "polarized":
            if col == 0:
                labels.append(left_label)
            elif col == n_cols - 1:
                labels.append(right_label)
            if row == 0:
                labels.append("Ideal")
            elif row == n_rows - 1:
                labels.append("Real")
        elif composition_type == "centred":
            if n_rows >= 3 and n_cols >= 3:
                is_centre = (
                    row > 0 and row < n_rows - 1 and col > 0 and col < n_cols - 1
                )
                if is_centre:
                    labels = ["Centre"]
                else:
                    labels = ["Margin"]
                    if col == 0:
                        labels.append(left_label)
                    elif col == n_cols - 1:
                        labels.append(right_label)
                    if row == 0:
                        labels.append("Ideal")
                    elif row == n_rows - 1:
                        labels.append("Real")
            else:
                # 2x2 grid: use polarized labels
                if col == 0:
                    labels.append(left_label)
                elif col == n_cols - 1:
                    labels.append(right_label)
                if row == 0:
                    labels.append("Ideal")
                elif row == n_rows - 1:
                    labels.append("Real")

        zone["semiotic_label"] = " / ".join(labels) if labels else "Margin"

    return zones


def _compute_framing(img_rgb: np.ndarray, img_gray: np.ndarray, saliency_map: np.ndarray,
                     n_rows: int, n_cols: int) -> dict:
    """Means of disconnection and connection — pp.203-204."""
    framing_result = vision.detect_framing_lines(img_gray)
    h, w = img_gray.shape

    # Empty space: large low-salience areas separating elements
    low_sal = (saliency_map < 0.1).astype(np.uint8)
    low_sal = cv2.morphologyEx(low_sal, cv2.MORPH_CLOSE,
                               cv2.getStructuringElement(cv2.MORPH_RECT, (20, 20)))
    contours, _ = cv2.findContours(low_sal, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    empty_regions = sum(1 for c in contours if cv2.contourArea(c) > h * w * 0.02)

    # Colour (dis)continuities between neighbouring zones, in CIELAB
    breaks, continuities, _ = hc.colour_links(img_rgb, n_rows, n_cols)

    # Diagonal vectors that lead the eye across zone boundaries
    crossing = 0
    for v in hr.line_vectors(vision.detect_vectors(img_gray, min_line_length=40.0)):
        a = (min(int(v["y1"] * n_rows), n_rows - 1), min(int(v["x1"] * n_cols), n_cols - 1))
        b = (min(int(v["y2"] * n_rows), n_rows - 1), min(int(v["x2"] * n_cols), n_cols - 1))
        crossing += a != b

    rhymes = hc.shape_rhymes(img_gray, n_rows, n_cols)
    n_pairs = n_rows * (n_cols - 1) + n_cols * (n_rows - 1)
    disconnection, connection = hc.framing_scores(
        framing_result["framing_score"], empty_regions, breaks, continuities,
        crossing, rhymes, n_pairs)
    return {
        "disconnection_score": disconnection,
        "connection_score": connection,
        "frame_lines": list(framing_result["lines"]),
        "empty_space_regions": empty_regions,
        "colour_discontinuities": breaks,
        "colour_continuities": continuities,
        "visual_vectors": crossing,
        "shape_rhymes": rhymes,
    }


def _associate_palette_zones(
    palette: list[dict], img_rgb: np.ndarray, n_rows: int, n_cols: int
) -> list[dict]:
    """Associate each palette colour with its dominant spatial zone."""
    h, w = img_rgb.shape[:2]

    for swatch in palette:
        r, g, b = swatch["rgb"]
        # Find where this colour appears most
        diff = np.abs(img_rgb.astype(float) - np.array([r, g, b], dtype=float))
        dist = np.sum(diff, axis=2)
        mask = dist < 80  # pixels close to this colour

        best_zone = "global"
        best_count = 0
        for zr in range(n_rows):
            for zc in range(n_cols):
                y1, y2 = zr * h // n_rows, (zr + 1) * h // n_rows
                x1, x2 = zc * w // n_cols, (zc + 1) * w // n_cols
                count = int(np.sum(mask[y1:y2, x1:x2]))
                if count > best_count:
                    best_count = count
                    v_pos = "top" if zr == 0 else ("bottom" if zr == n_rows - 1 else "center")
                    h_pos = "left" if zc == 0 else ("right" if zc == n_cols - 1 else "center")
                    best_zone = f"{v_pos}-{h_pos}" if v_pos != h_pos else v_pos

        swatch["zone_association"] = best_zone

    return palette


def _original_path(image_id: str):
    """The uploaded file, for its EXIF; None when the pixels came from elsewhere (tests)."""
    try:
        return get_image_path(image_id)
    except FileNotFoundError:
        return None


def _compute(req: "CompositionalRequest", models) -> dict:
    """CPU-bound part of the analysis; runs in a worker thread."""
    img_rgb = load_image(req.image_id)

    img_gray = to_grayscale(img_rgb)
    h, w = img_rgb.shape[:2]
    n_rows, n_cols = _parse_grid_size(req.grid_size)

    # 1. Compute saliency map
    # The learned model is optional: without it the spectral residual is used,
    # and the method actually used is returned so the interface can say so.
    saliency_map = None
    saliency_used = req.saliency_method
    if req.saliency_method == "learned" and models is not None:
        saliency_map = models.predict_saliency(img_rgb)
    if saliency_map is None and req.saliency_method == "itti":
        saliency_map = vision.compute_saliency_itti(img_rgb)
    if saliency_map is None:
        saliency_map = vision.compute_saliency_spectral(img_rgb)
        saliency_used = "spectral"

    # 2. Compute spatial zones
    raw_zones = vision.compute_spatial_zones(saliency_map, img_rgb, n_cols, n_rows)

    # 3. Compute depth map for foreground_ratio
    depth_map = vision.estimate_depth_map(img_rgb, models)

    # Enrich zones with depth-based foreground ratio
    for zone in raw_zones:
        r, c = zone["row"], zone["col"]
        y1 = r * h // n_rows
        y2 = (r + 1) * h // n_rows
        x1 = c * w // n_cols
        x2 = (c + 1) * w // n_cols
        zone_depth = depth_map[y1:y2, x1:x2]
        # Foreground = high depth values (close to camera)
        zone["foreground_ratio"] = round(float(np.mean(zone_depth > 0.6)), 3)

    # Participants per zone: human figures are a salience factor (p.202)
    for obj in (models.detect_objects(img_rgb) if models else []):
        x1, y1, x2, y2 = obj["bbox"]
        r = min(n_rows - 1, int((y1 + y2) / 2 * n_rows))
        c = min(n_cols - 1, int((x1 + x2) / 2 * n_cols))
        zone = raw_zones[r * n_cols + c]
        zone["object_count"] += 1
        zone["has_human_figure"] = zone["has_human_figure"] or obj["is_human"]

    # 4. Classify composition type (Fig. 6.21, p.210)
    frame_lines = vision.detect_framing_lines(img_gray)["lines"]
    comp = hc.classify_composition(saliency_map, raw_zones, frame_lines)
    composition_type = comp["composition_type"]
    # The 3rd edition no longer has a circular composition, only a circular
    # reading path (p.215): a circular centred layout is a centre-margin one.
    if current_edition() == "3rd" and comp["centred_subtype"] == "circular":
        comp["centred_subtype"] = "centre_margin"
    centred_subtype = comp["centred_subtype"]
    polarization_axes = comp["polarization_axes"]
    has_triptych = comp["has_triptych"]
    triptych_orientation = comp["triptych_orientation"]

    # 5. Assign semiotic labels
    raw_zones = _assign_semiotic_labels(
        raw_zones, n_rows, n_cols, composition_type, req.reading_direction
    )

    # 6. Colour palette
    raw_palette = vision.extract_color_palette(img_rgb, 6, 100)
    palette_with_zones = _associate_palette_zones(raw_palette, img_rgb, n_rows, n_cols)

    # 7. Framing analysis
    framing_data = _compute_framing(img_rgb, img_gray, saliency_map, n_rows, n_cols)

    # 8. Reading path
    raw_waypoints = vision.compute_reading_path(saliency_map, 10)
    reading_path_data = hc.classify_reading_path(raw_waypoints, req.reading_direction)

    # 9. Dominant structure
    dominant = hc.dominant_structure(comp, saliency_map)

    # 10. Downsample saliency map for JSON response
    sal_small = cv2.resize(saliency_map, (50, 50), interpolation=cv2.INTER_AREA)
    saliency_list = [[round(float(v), 4) for v in row] for row in sal_small]

    return {
        "img_b64": image_to_base64(img_rgb),
        "composition_type": composition_type,
        "centred_subtype": centred_subtype,
        "polarization_axes": polarization_axes,
        "has_triptych": has_triptych,
        "triptych_orientation": triptych_orientation,
        "raw_zones": raw_zones,
        "palette_with_zones": palette_with_zones,
        "framing_data": framing_data,
        "reading_path_data": reading_path_data,
        "dominant": dominant,
        "saliency_list": saliency_list,
        "saliency_method": saliency_used,
        "colour_profile": hcol.colour_profile(img_rgb),
        "materiality": hmat.classify_technology(img_rgb, _original_path(req.image_id)),
        "verbal_text": hv.analyse_verbal(
            models.read_text(img_rgb) if models is not None else None,
            saliency_map, img_rgb, frame_lines, req.reading_direction),
    }


def _verbal_summary(v: dict) -> dict | None:
    """What the interpreter needs about verbal text: the strings (capped) and the labels."""
    if not v.get("has_text"):
        return None
    texts = [b["text"] for b in v["blocks"]][:12]
    return {
        "text": " / ".join(texts)[:600],
        "text_share": v["text_share"],
        "ideal_real": v["ideal_real"],
        "given_new": v["given_new"],
        "framing": v["framing"],
        "most_salient": v["salience"],
    }


@router.post("/compositional", response_model=CompositionalResult)
async def analyse_compositional(req: CompositionalRequest, request: Request):
    """Analyse compositional meaning: information value, salience, framing, reading path."""
    try:
        c = await run_in_threadpool(_compute, req, get_models(request))
    except FileNotFoundError:
        raise HTTPException(404, tr("err.image_not_found", image_id=req.image_id))

    composition_type = c["composition_type"]
    centred_subtype = c["centred_subtype"]
    polarization_axes = c["polarization_axes"]
    has_triptych = c["has_triptych"]
    triptych_orientation = c["triptych_orientation"]
    raw_zones = c["raw_zones"]
    palette_with_zones = c["palette_with_zones"]
    framing_data = c["framing_data"]
    reading_path_data = c["reading_path_data"]
    dominant = c["dominant"]
    saliency_list = c["saliency_list"]

    # 11. Generate interpretation
    from core.interpretation import interpret_with_engine
    lang = current_language()

    interpretation_data = {
        "composition_type": composition_type,
        "centred_subtype": centred_subtype,
        "polarization_axes": polarization_axes,
        "has_triptych": has_triptych,
        "dominant_structure": dominant,
        "framing": framing_data,
        "reading_path": {
            "path_shape": reading_path_data["path_shape"],
            "n_waypoints": len(reading_path_data["waypoints"]),
        },
        "n_zones": len(raw_zones),
        "verbal_text": _verbal_summary(c["verbal_text"]),
        "zone_summaries": [
            {
                "label": z["semiotic_label"],
                "saliency": round(z["mean_saliency"], 3),
                "weight": round(z["visual_weight"], 3),
            }
            for z in raw_zones
        ],
    }

    interpretation, engine = await interpret_with_engine(
        "compositional", interpretation_data, c["img_b64"],
        image_description=req.image_description,
        language=lang,
    )

    # Build response
    zones_out = [
        SpatialZone(
            zone_id=z["zone_id"],
            position_label=z["position_label"],
            semiotic_label=z["semiotic_label"],
            mean_saliency=round(z["mean_saliency"], 4),
            visual_weight=round(z["visual_weight"], 4),
            color_temperature=z["color_temperature"],
            edge_density=round(z["edge_density"], 4),
            object_count=z["object_count"],
            tonal_contrast=round(z["tonal_contrast"], 4),
            colour_contrast=round(z["colour_contrast"], 4),
            has_human_figure=z["has_human_figure"],
            foreground_ratio=round(z["foreground_ratio"], 4),
            sharpness=round(z["sharpness"], 4),
            information_value_score=round(z["information_value_score"], 4),
        )
        for z in raw_zones
    ]

    palette_out = [
        ColorSwatch(
            hex=p["hex"],
            rgb=tuple(p["rgb"]) if isinstance(p["rgb"], list) else p["rgb"],
            proportion=round(p["proportion"], 4),
            zone_association=p.get("zone_association", "global"),
            features=hcol.swatch_features(tuple(int(v) for v in p["rgb"])),
        )
        for p in palette_with_zones
    ]

    return CompositionalResult(
        composition_type=composition_type,
        centred_subtype=centred_subtype,
        polarization_axes=polarization_axes,
        has_triptych=has_triptych,
        triptych_orientation=triptych_orientation,
        zones=zones_out,
        saliency_map=saliency_list,
        saliency_method=c["saliency_method"],
        color_palette=palette_out,
        framing=FramingAnalysis(**framing_data),
        reading_path=ReadingPath(**reading_path_data),
        dominant_structure=dominant,
        colour_profile=c["colour_profile"],
        materiality=c["materiality"],
        verbal_text=c["verbal_text"],
        interpretation=interpretation,
        interpretation_engine=engine,
        interpretation_language=lang,
    )
