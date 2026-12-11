"""Interactive meaning (Ch. 4): social distance, gaze, camera angles."""

from __future__ import annotations

import math

import numpy as np

# COCO keypoint indices (RTMO output order).
NOSE, L_EYE, R_EYE, L_EAR, R_EAR = 0, 1, 2, 3, 4
L_SHO, R_SHO, L_ELB, R_ELB, L_WRI, R_WRI = 5, 6, 7, 8, 9, 10
L_HIP, R_HIP, L_KNEE, R_KNEE, L_ANK, R_ANK = 11, 12, 13, 14, 15, 16

KP_CONF = 0.3          # keypoint counts as visible above this confidence
FRAME_EDGE = 0.985     # an ankle this low may have its foot cut off

# Demand/offer (pp.117-118) is about the gaze meeting the viewer's; the book
# gives no angle. We only have head pose (no iris model), and portraits often
# turn the head while the eyes find the lens, so the limits are an
# implementation choice: |pan| < 25 and |tilt| < 20 degrees.
GAZE_PAN_DEG = 25.0
GAZE_TILT_DEG = 20.0

# Shot -> social distance, after Hall as used on pp.124-125 (2nd ed.) /
# pp.123-124 (3rd ed.): head only = intimate; head and shoulders / waist up =
# personal; knees up and full figure = social; full figure with space around
# it = public; anything wider = very public.
SHOT_TO_DISTANCE = {
    "extreme_close_up": "intimate",
    "close_up": "personal",
    "medium_close": "personal",
    "medium": "social",
    "medium_long": "social",
    "long": "public",
    "very_long": "very_public",
}


def visible(kps, idx: int) -> bool:
    """True if keypoint `idx` is confidently detected inside the frame."""
    if not kps or idx >= len(kps):
        return False
    x, y, c = kps[idx]
    return c >= KP_CONF and 0.0 <= x <= 1.0 and 0.0 <= y <= 1.0


def _any(kps, *idx) -> bool:
    return any(visible(kps, i) for i in idx)


def shot_from_body(bbox, keypoints) -> str:
    """Shot type from the lowest visible body part (pp.124-125).

    Close shot = head and shoulders; medium close = cut at the waist; medium =
    cut at the knees; medium long = full figure; long = the figure takes
    about half the frame height; very long = anything wider.
    """
    height = bbox[3] - bbox[1]
    if not _any(keypoints, NOSE, L_EYE, R_EYE, L_EAR, R_EAR, L_SHO, R_SHO):
        return shot_from_box_height(height)    # head out of frame: no evidence
    ankles = [keypoints[i][1] for i in (L_ANK, R_ANK) if visible(keypoints, i)]
    if ankles and max(ankles) < FRAME_EDGE:
        if height >= 0.6:
            return "medium_long"
        return "long" if height >= 0.3 else "very_long"
    if _any(keypoints, L_KNEE, R_KNEE):
        return "medium"
    if _any(keypoints, L_HIP, R_HIP):
        return "medium_close"
    if _any(keypoints, L_SHO, R_SHO):
        return "close_up"
    return "extreme_close_up"


def shot_from_box_height(height: float) -> str:
    """Fallback when there are no keypoints: the box height alone."""
    if height > 0.8:
        return "close_up"
    if height > 0.6:
        return "medium_close"
    if height > 0.45:
        return "medium"
    if height > 0.3:
        return "medium_long"
    return "long" if height > 0.15 else "very_long"


def shot_from_face(face_bbox) -> str:
    """Fallback when no body was matched: face height relative to the frame.

    A head is roughly 1/7.5 of a standing body, so a face filling a fraction
    f of the frame height implies a body of about 6f frame heights.
    """
    fh = face_bbox[3] - face_bbox[1]
    if fh > 0.45:
        return "extreme_close_up"
    if fh > 0.22:
        return "close_up"
    if fh > 0.12:
        return "medium_close"
    if fh > 0.08:
        return "medium"
    if fh > 0.05:
        return "medium_long"
    return "long" if fh > 0.025 else "very_long"


def social_distance(shot: str) -> str:
    return SHOT_TO_DISTANCE[shot]


# ----- Head pose from YuNet's five landmarks -----

def head_pose_5pt(r_eye, l_eye, nose, r_mouth, l_mouth) -> tuple[float, float, float]:
    """Approximate pan, tilt, roll in degrees from five face landmarks.

    Pan > 0: the face turns towards the image's right. The nose tip sits in
    front of the eye plane (about 0.55 inter-ocular distances), so its
    horizontal offset from the eye midpoint over the projected eye distance
    is ~0.55*tan(pan). Tilt > 0: the face looks up; uses the nose height
    between eye line and mouth line (~0.55 of the way down when level).
    Roll: slope of the eye line. Points are (x, y) in pixels; r_eye is the
    subject's right eye (image left).
    """
    ex, ey = (r_eye[0] + l_eye[0]) / 2, (r_eye[1] + l_eye[1]) / 2
    dx, dy = l_eye[0] - r_eye[0], l_eye[1] - r_eye[1]
    iod = math.hypot(dx, dy)
    if iod < 1e-6:
        return 0.0, 0.0, 0.0
    roll = math.degrees(math.atan2(dy, dx))
    # Work in the eye-aligned frame so roll does not leak into pan/tilt.
    c, s = dx / iod, dy / iod

    def rot(p):
        px, py = p[0] - ex, p[1] - ey
        return px * c + py * s, -px * s + py * c

    nx, ny = rot(nose)
    my = (rot(r_mouth)[1] + rot(l_mouth)[1]) / 2
    pan = math.degrees(math.atan(nx / (0.55 * iod)))
    tilt = 0.0
    if my > 1e-6:
        ratio = ny / my
        tilt = max(-60.0, min(60.0, (0.55 - ratio) * 160))
    return round(pan, 2), round(tilt, 2), round(roll, 2)


def gaze_type(pan: float, tilt: float) -> str:
    """Demand if the face is turned to the viewer (pp.117-118), else offer."""
    return "demand" if abs(pan) < GAZE_PAN_DEG and abs(tilt) < GAZE_TILT_DEG else "offer"


# ----- Camera angles -----

def _inside(x: float, y: float, boxes) -> bool:
    return any(b[0] <= x <= b[2] and b[1] <= y <= b[3] for b in boxes)


def vertical_angle_from_lines(lines, exclude_boxes=(), min_len: float = 0.12,
                              min_side_weight: float = 0.3) -> tuple[str | None, float]:
    """High / low / eye level from the convergence of near-vertical lines.

    Looking down (high angle, p.140) makes verticals converge below the frame:
    lines left of centre lean right going down and those right of centre lean
    left. Looking up does the opposite. Lines must exist on both sides of the
    centre (summed length >= `min_side_weight` image heights each), otherwise
    there is no evidence and None is returned; lines on people are ignored.
    Returns (label or None, b) with b = change of slope dx/dy per unit of
    horizontal position, ~ -tan(camera pitch).
    """
    sides = {"L": [0.0, 0.0, 0.0], "R": [0.0, 0.0, 0.0]}   # weight, sum w*x, sum w*k
    tan_max = math.tan(math.radians(15))
    for ln in lines:
        x1, y1, x2, y2 = ln["x1"], ln["y1"], ln["x2"], ln["y2"]
        if y2 < y1:
            x1, y1, x2, y2 = x2, y2, x1, y1
        dy = y2 - y1
        if dy < min_len:
            continue
        k = (x2 - x1) / dy
        xm, ym = (x1 + x2) / 2, (y1 + y2) / 2
        if abs(k) > tan_max or _inside(xm, ym, exclude_boxes):
            continue
        if abs(xm - 0.5) < 0.1:
            continue
        acc = sides["L" if xm < 0.5 else "R"]
        acc[0] += dy
        acc[1] += dy * (xm - 0.5)
        acc[2] += dy * k
    (wl, xl, kl), (wr, xr, kr) = sides["L"], sides["R"]
    if wl < min_side_weight or wr < min_side_weight:
        return None, 0.0
    b = (kr / wr - kl / wl) / (xr / wr - xl / wl)
    if b < -0.1:
        return "high", b
    if b > 0.1:
        return "low", b
    return "eye_level", b


def vertical_angle(lines, faces, person_boxes=()) -> str:
    """Line convergence first; otherwise faces turned to us, tilted up/down."""
    label, _ = vertical_angle_from_lines(lines, person_boxes)
    if label:
        return label
    tilts = [f["tilt_angle"] for f in faces if abs(f.get("pan_angle", 0)) < GAZE_PAN_DEG]
    if tilts:
        t = float(np.median(tilts))
        if t > 20:
            return "high"     # faces look up at a camera placed above them
        if t < -20:
            return "low"
    return "eye_level"


def body_yaw(keypoints, aspect: float = 1.0) -> float | None:
    """Torso rotation in degrees from shoulder width over torso length.

    Between COCO joint keypoints a frontal torso is about 0.65 times as wide
    (shoulder to shoulder) as it is long (shoulder to hip), calibrated on
    pedestrians walking towards the camera; turning shrinks the width by
    cos(yaw). Arm swing and twisting make this a weak cue.
    `aspect` = image width / height, since keypoints are normalised per axis.
    """
    if not (visible(keypoints, L_SHO) and visible(keypoints, R_SHO)):
        return None
    sx = abs(keypoints[L_SHO][0] - keypoints[R_SHO][0]) * aspect
    sy = abs(keypoints[L_SHO][1] - keypoints[R_SHO][1])
    width = math.hypot(sx, sy)
    if visible(keypoints, L_HIP) and visible(keypoints, R_HIP):
        smid = ((keypoints[L_SHO][0] + keypoints[R_SHO][0]) / 2,
                (keypoints[L_SHO][1] + keypoints[R_SHO][1]) / 2)
        hmid = ((keypoints[L_HIP][0] + keypoints[R_HIP][0]) / 2,
                (keypoints[L_HIP][1] + keypoints[R_HIP][1]) / 2)
        torso = math.hypot((smid[0] - hmid[0]) * aspect, smid[1] - hmid[1])
        if torso > 1e-6:
            return math.degrees(math.acos(min(1.0, width / torso / 0.65)))
    return None


def horizontal_angle(main_person: dict | None, faces, vp, aspect: float = 1.0) -> str:
    """Frontal vs oblique (pp.133-136): the subject's frontal plane vs ours.

    Face pan first (the most direct cue), then the torso rotation of the
    main person, then the vanishing point for scenes without people.
    """
    if faces:
        pan = float(np.median([abs(f.get("pan_angle", 0)) for f in faces]))
        return "frontal" if pan < 30 else "oblique"
    if main_person is not None:
        yaw = body_yaw(main_person.get("keypoints"), aspect)
        if yaw is not None:
            return "frontal" if yaw < 45 else "oblique"
    if vp and isinstance(vp.get("vp_x"), (int, float)):
        return "frontal" if 0.3 <= vp["vp_x"] <= 0.7 else "oblique"
    return "frontal"


def main_person(persons: list[dict]) -> dict | None:
    """The largest detected person."""
    if not persons:
        return None
    return max(persons, key=lambda p: (p["bbox"][2] - p["bbox"][0]) * (p["bbox"][3] - p["bbox"][1]))


def match_faces_to_persons(faces: list[dict], persons: list[dict]) -> dict[int, dict | None]:
    """Assign each face to the person whose head keypoints or box hold it."""
    out: dict[int, dict | None] = {}
    taken: set[int] = set()
    for face in sorted(faces, key=lambda f: -(f["face_bbox"][3] - f["face_bbox"][1])):
        fx1, fy1, fx2, fy2 = face["face_bbox"]
        fcx, fcy = (fx1 + fx2) / 2, (fy1 + fy2) / 2
        best, best_d = None, float("inf")
        for i, p in enumerate(persons):
            if i in taken:
                continue
            px1, py1, px2, py2 = p["bbox"]
            if not (px1 <= fcx <= px2 and py1 <= fcy <= py2):
                continue
            kps = p.get("keypoints")
            if visible(kps, NOSE):
                d = math.hypot(kps[NOSE][0] - fcx, kps[NOSE][1] - fcy)
            else:
                d = abs(fcy - py1) + abs(fcx - (px1 + px2) / 2)
            if d < best_d:
                best, best_d = i, d
        if best is not None:
            taken.add(best)
        out[face["face_id"]] = persons[best] if best is not None else None
    return out
