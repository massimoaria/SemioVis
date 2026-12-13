"""Representational meaning (Ch. 2-3): vectors, processes, participant roles.

A narrative process needs a vector that links participants (p.59). Vectors
come from three sources here: extended arms (body keypoints), eyelines (head
pose) and long diagonal lines. Structural horizontals and verticals (horizon,
architecture) are not taken as vectors.
"""

from __future__ import annotations

import math

import numpy as np

from core.heuristics.interactive import (
    GAZE_PAN_DEG, L_ELB, L_SHO, L_WRI, R_ELB, R_SHO, R_WRI, visible,
)

ARM_STRAIGHT_DEG = 140.0   # elbow angle above which an arm counts as extended
RAY_LENGTH = 0.8           # how far (in image widths) a limb or gaze vector reaches
MAX_LINE_VECTORS = 40


def _direction(angle: float) -> str:
    if angle < 15 or angle > 165:
        return "horizontal"
    if 75 < angle < 105:
        return "vertical"
    return "diagonal"


def _vector(x1, y1, x2, y2, source: str, owner: int | None = None) -> dict:
    dx, dy = x2 - x1, y2 - y1
    angle = math.degrees(math.atan2(abs(dy), abs(dx)))
    return {"x1": x1, "y1": y1, "x2": x2, "y2": y2, "angle": round(angle, 2),
            "strength": round(min(1.0, math.hypot(dx, dy) / math.sqrt(2)), 4),
            "direction": _direction(angle), "source": source,
            "from_participant": owner, "to_participant": None}


def line_vectors(lines: list[dict]) -> list[dict]:
    """Diagonal Hough lines, strongest first; horizontals/verticals dropped."""
    out = [_vector(ln["x1"], ln["y1"], ln["x2"], ln["y2"], "line")
           for ln in lines if 15 <= ln["angle"] <= 75]
    out.sort(key=lambda v: -v["strength"])
    return out[:MAX_LINE_VECTORS]


def _elbow_angle(s, e, w) -> float:
    a = (s[0] - e[0], s[1] - e[1])
    b = (w[0] - e[0], w[1] - e[1])
    na, nb = math.hypot(*a), math.hypot(*b)
    if na < 1e-6 or nb < 1e-6:
        return 0.0
    cos = max(-1.0, min(1.0, (a[0] * b[0] + a[1] * b[1]) / (na * nb)))
    return math.degrees(math.acos(cos))


def limb_vectors(person: dict, owner: int | None, aspect: float = 1.0) -> list[dict]:
    """Extended arms as vectors from shoulder through wrist.

    An arm counts when shoulder, elbow and wrist are visible, the elbow is
    nearly straight and the arm points away from the body (not hanging down).
    """
    kps = person.get("keypoints")
    out = []
    for s_i, e_i, w_i in ((L_SHO, L_ELB, L_WRI), (R_SHO, R_ELB, R_WRI)):
        if not all(visible(kps, i) for i in (s_i, e_i, w_i)):
            continue
        s, e, w = (kps[i][:2] for i in (s_i, e_i, w_i))
        # Angles in pixel space: scale x by the aspect ratio.
        sp, ep, wp = ((p[0] * aspect, p[1]) for p in (s, e, w))
        if _elbow_angle(sp, ep, wp) < ARM_STRAIGHT_DEG:
            continue
        dx, dy = wp[0] - sp[0], wp[1] - sp[1]
        if math.degrees(math.atan2(dy, abs(dx))) > 60:      # hanging arm
            continue
        n = math.hypot(dx, dy)
        if n < 1e-6:
            continue
        ux, uy = dx / n / aspect, dy / n
        out.append(_vector(w[0], w[1], w[0] + ux * RAY_LENGTH, w[1] + uy * RAY_LENGTH,
                           "limb", owner))
    return out


def gaze_vector(face: dict, owner: int | None, aspect: float = 1.0) -> dict | None:
    """Eyeline of a face turned away from the viewer (pan beyond the demand limit)."""
    pan, tilt = face.get("pan_angle", 0.0), face.get("tilt_angle", 0.0)
    if abs(pan) < GAZE_PAN_DEG:
        return None
    x1, y1, x2, y2 = face["face_bbox"]
    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
    dx = math.sin(math.radians(pan))
    dy = -math.sin(math.radians(tilt))
    n = math.hypot(dx, dy)
    ux, uy = dx / n / aspect, dy / n
    return _vector(cx, cy, cx + ux * RAY_LENGTH, cy + uy * RAY_LENGTH, "gaze", owner)


def _ray_hits_box(x0, y0, x1, y1, box) -> float | None:
    """Parameter t in [0, 1] where the segment first enters `box`, else None."""
    bx1, by1, bx2, by2 = box
    t0, t1 = 0.0, 1.0
    for p, q in ((-(x1 - x0), x0 - bx1), (x1 - x0, bx2 - x0),
                 (-(y1 - y0), y0 - by1), (y1 - y0, by2 - y0)):
        if abs(p) < 1e-12:
            if q < 0:
                return None
            continue
        t = q / p
        if p < 0:
            t0 = max(t0, t)
        else:
            t1 = min(t1, t)
        if t0 > t1:
            return None
    return t0


def _contains(box, x, y) -> bool:
    return box[0] <= x <= box[2] and box[1] <= y <= box[3]


def link_vectors(vectors: list[dict], boxes: list, animate: list[bool] | None = None) -> None:
    """Set `to_participant`: the nearest other box the vector runs into.

    Line vectors only link two boxes they touch at both ends while bridging
    the space between them (midpoint outside both), so edges inside
    overlapping figures do not count; and one of the two must be animate
    (human or animal), since Actors are typically people or animals (p.63)
    and an edge between two objects (a knife by a bowl) is no action.
    """
    animate = animate if animate is not None else [True] * len(boxes)
    for v in vectors:
        if v["source"] == "line":
            mx, my = (v["x1"] + v["x2"]) / 2, (v["y1"] + v["y2"]) / 2
            starts = [i for i, b in enumerate(boxes) if _contains(b, v["x1"], v["y1"])]
            ends = [i for i, b in enumerate(boxes) if _contains(b, v["x2"], v["y2"])]
            pair = next(((a, b) for a in starts for b in ends if a != b
                         and (animate[a] or animate[b])
                         and not _contains(boxes[a], mx, my)
                         and not _contains(boxes[b], mx, my)), None)
            if pair and v["strength"] >= 0.15:
                v["from_participant"], v["to_participant"] = pair
            continue
        best, best_t = None, 2.0
        for i, b in enumerate(boxes):
            if i == v["from_participant"] or _contains(b, v["x1"], v["y1"]):
                continue
            t = _ray_hits_box(v["x1"], v["y1"], v["x2"], v["y2"], b)
            if t is not None and t < best_t:
                best, best_t = i, t
        v["to_participant"] = best


def owner_of(box, boxes: list) -> int | None:
    """Index of the participant box that best overlaps `box` (IoU >= 0.3)."""
    best, best_iou = None, 0.3
    for i, b in enumerate(boxes):
        ix = max(0.0, min(box[2], b[2]) - max(box[0], b[0]))
        iy = max(0.0, min(box[3], b[3]) - max(box[1], b[1]))
        inter = ix * iy
        union = ((box[2] - box[0]) * (box[3] - box[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter)
        iou = inter / union if union > 0 else 0.0
        if iou > best_iou:
            best, best_iou = i, iou
    return best


def face_owner(face_box, boxes: list, labels: list[str]) -> int | None:
    """The person box holding the face centre (smallest such box)."""
    cx, cy = (face_box[0] + face_box[2]) / 2, (face_box[1] + face_box[3]) / 2
    cands = [i for i, b in enumerate(boxes) if labels[i] == "person" and _contains(b, cx, cy)]
    if not cands:
        return None
    return min(cands, key=lambda i: (boxes[i][2] - boxes[i][0]) * (boxes[i][3] - boxes[i][1]))


def classify(vectors: list[dict], participants: list[dict]) -> dict:
    """Narrative vs conceptual structure, subtype and participant roles.

    Narrative (Ch. 2): bidirectional if two participants are linked both ways
    (p.66); transactional if an action vector (arm, connecting line) links
    Actor to Goal (p.63-64); reactional if an eyeline links a Reacter to a
    Phenomenon (p.67); non-transactional if participants emit action vectors
    that reach nothing (p.63); an event if an action vector reaches a Goal
    but comes from no participant (2nd ed. p. 64; 3rd ed. p. 60). Otherwise conceptual (Ch. 3).
    """
    roles: list[set[str]] = [set() for _ in participants]
    linked = [v for v in vectors if v.get("to_participant") is not None]
    action = [v for v in linked if v["source"] in ("limb", "line") and v.get("from_participant") is not None]
    gaze = [v for v in linked if v["source"] == "gaze" and v.get("from_participant") is not None]
    events = [v for v in linked if v["source"] in ("limb", "line") and v.get("from_participant") is None]
    emitted = [v for v in vectors if v["source"] in ("limb", "gaze") and v.get("from_participant") is not None]

    for v in action:
        roles[v["from_participant"]].add("Actor")
        roles[v["to_participant"]].add("Goal")
    for v in gaze:
        roles[v["from_participant"]].add("Reacter")
        roles[v["to_participant"]].add("Phenomenon")

    pairs = {(v["from_participant"], v["to_participant"]) for v in action + gaze
             if v["from_participant"] is not None}
    result = {"structure_type": "narrative", "narrative_subtype": None,
              "conceptual_subtype": None, "roles": [sorted(r) for r in roles]}
    if any((b, a) in pairs for a, b in pairs):
        result["narrative_subtype"] = "bidirectional"
    elif action:
        result["narrative_subtype"] = "transactional"
    elif gaze:
        result["narrative_subtype"] = "reactional"
    elif events:
        for v in events:
            roles[v["to_participant"]].add("Goal")
        result["roles"] = [sorted(r) for r in roles]
        result["narrative_subtype"] = "event"
    elif emitted:
        for v in emitted:
            roles[v["from_participant"]].add("Actor" if v["source"] == "limb" else "Reacter")
        result["roles"] = [sorted(r) for r in roles]
        result["narrative_subtype"] = "non_transactional"
    else:
        result["structure_type"] = "conceptual"
        result["conceptual_subtype"] = conceptual_subtype(participants)
        if result["conceptual_subtype"] == "analytical":
            carrier = _carrier(participants)
            result["roles"] = [["Carrier"] if i == carrier else ["Possessive Attribute"]
                               for i in range(len(participants))]
        elif result["conceptual_subtype"] == "symbolic" and participants:
            big = max(range(len(participants)), key=lambda i: _area(participants[i]["bbox"]))
            result["roles"] = [["Carrier"] if i == big else [] for i in range(len(participants))]
    return result


def _area(b) -> float:
    return max(0.0, b[2] - b[0]) * max(0.0, b[3] - b[1])


def _carrier(participants) -> int | None:
    """A participant whose box contains at least two others (part-whole)."""
    for i, p in enumerate(participants):
        inside = sum(1 for j, q in enumerate(participants) if j != i
                     and _contains(p["bbox"], (q["bbox"][0] + q["bbox"][2]) / 2,
                                   (q["bbox"][1] + q["bbox"][3]) / 2)
                     and _area(q["bbox"]) < 0.5 * _area(p["bbox"]))
        if inside >= 2:
            return i
    return None


def conceptual_subtype(participants: list[dict]) -> str:
    """Analytical, classificational or symbolic (Ch. 3).

    Classificational (pp.79-81, covert taxonomy): three or more participants
    of one kind and similar size aligned in a row or column, or five or more
    (a group portrait in rows is the book's own example). Analytical (p.87):
    a Carrier containing its Possessive Attributes. Symbolic (p.105)
    otherwise: one participant foregrounded as Carrier.
    """
    labels = [p["label"] for p in participants]
    for kind in set(labels):
        group = [p["bbox"] for p in participants if p["label"] == kind]
        if len(group) < 3:
            continue
        areas = np.array([_area(b) for b in group])
        cx = np.array([(b[0] + b[2]) / 2 for b in group])
        cy = np.array([(b[1] + b[3]) / 2 for b in group])
        even = float(areas.std() / (areas.mean() + 1e-9)) < 0.5
        aligned = min(float(cx.std()), float(cy.std())) < 0.06
        if even and (aligned or len(group) >= 5):
            return "classificational"
    if len(participants) >= 3 and _carrier(participants) is not None:
        return "analytical"
    return "symbolic"
