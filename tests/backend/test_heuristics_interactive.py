"""Interactive-meaning rules on hand-built detections (Ch. 4)."""

import math

import pytest

from core.heuristics import interactive as hi


def body(visible: set[int], ankle_y: float = 0.9) -> list[list[float]]:
    """17 COCO keypoints; those in `visible` get confidence 0.9."""
    ys = [0.1] * 5 + [0.2] * 2 + [0.35] * 2 + [0.45] * 2 + [0.5] * 2 + [0.7] * 2 + [ankle_y] * 2
    xs = [0.5, 0.48, 0.52, 0.46, 0.54, 0.42, 0.58, 0.40, 0.60, 0.40, 0.60, 0.45, 0.55, 0.45, 0.55, 0.45, 0.55]
    return [[x, y, 0.9 if i in visible else 0.05] for i, (x, y) in enumerate(zip(xs, ys))]


HEAD = {0, 1, 2, 3, 4}
SHOULDERS = HEAD | {5, 6}
WAIST = SHOULDERS | {7, 8, 11, 12}
KNEES = WAIST | {13, 14}
FULL = KNEES | {15, 16}


@pytest.mark.parametrize("vis, height, ankle_y, shot", [
    (FULL, 0.85, 0.92, "medium_long"),
    (FULL, 0.45, 0.92, "long"),
    (FULL, 0.2, 0.92, "very_long"),
    (FULL, 0.85, 0.995, "medium"),      # feet cut off by the frame: knees count
    (KNEES, 0.9, 0.9, "medium"),
    (WAIST, 0.9, 0.9, "medium_close"),
    (SHOULDERS, 0.9, 0.9, "close_up"),
    (HEAD, 0.9, 0.9, "extreme_close_up"),
])
def test_shot_from_lowest_visible_part(vis, height, ankle_y, shot):
    bbox = (0.3, 0.05, 0.7, 0.05 + height)
    assert hi.shot_from_body(bbox, body(vis, ankle_y)) == shot


def test_shot_without_head_falls_back_to_box():
    assert hi.shot_from_body((0, 0.5, 0.1, 0.75), body({9, 10})) == hi.shot_from_box_height(0.25)


def test_distance_mapping_follows_hall():
    assert hi.social_distance("extreme_close_up") == "intimate"
    assert hi.social_distance("close_up") == "personal"
    assert hi.social_distance("medium") == "social"
    assert hi.social_distance("long") == "public"
    assert hi.social_distance("very_long") == "very_public"


FRONTAL = dict(r_eye=(40, 50), l_eye=(60, 50), nose=(50, 60), r_mouth=(42, 68), l_mouth=(58, 68))


def _rotate(p, deg, c=(50, 50)):
    a = math.radians(deg)
    x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(a) - y * math.sin(a), c[1] + x * math.sin(a) + y * math.cos(a))


def test_frontal_face_is_demand():
    pan, tilt, roll = hi.head_pose_5pt(**FRONTAL)
    assert abs(pan) < 1 and abs(tilt) < 5 and abs(roll) < 1
    assert hi.gaze_type(pan, tilt) == "demand"


def test_turned_face_is_offer_and_sign_follows_image_side():
    right = dict(FRONTAL, nose=(58, 60))
    left = dict(FRONTAL, nose=(42, 60))
    pr, _, _ = hi.head_pose_5pt(**right)
    pl, _, _ = hi.head_pose_5pt(**left)
    assert pr > 30 and pl < -30
    assert hi.gaze_type(pr, 0) == "offer"


def test_roll_does_not_leak_into_pan():
    rolled = {k: _rotate(v, 30) for k, v in FRONTAL.items()}
    pan, tilt, roll = hi.head_pose_5pt(**rolled)
    assert roll == pytest.approx(30, abs=0.5)
    assert abs(pan) < 1 and abs(tilt) < 5


def test_tilt_sign():
    up = dict(FRONTAL, nose=(50, 54))      # nose close to the eye line
    down = dict(FRONTAL, nose=(50, 66))
    assert hi.head_pose_5pt(**up)[1] > 20
    assert hi.head_pose_5pt(**down)[1] < -20


def _verticals(k_left: float, k_right: float):
    return [{"x1": x - k * 0.3, "y1": 0.2, "x2": x + k * 0.3, "y2": 0.8}
            for x, k in [(0.15, k_left), (0.25, k_left), (0.75, k_right), (0.85, k_right)]]


def test_verticals_converging_below_mean_high_angle():
    assert hi.vertical_angle_from_lines(_verticals(0.1, -0.1))[0] == "high"


def test_verticals_converging_above_mean_low_angle():
    assert hi.vertical_angle_from_lines(_verticals(-0.1, 0.1))[0] == "low"


def test_parallel_verticals_mean_eye_level():
    assert hi.vertical_angle_from_lines(_verticals(0.0, 0.0))[0] == "eye_level"


def test_verticals_on_one_side_are_no_evidence():
    lines = [ln for ln in _verticals(0.1, -0.1) if ln["x1"] < 0.5]
    assert hi.vertical_angle_from_lines(lines)[0] is None


def test_lines_on_people_are_ignored():
    assert hi.vertical_angle_from_lines(_verticals(0.1, -0.1), [(0, 0, 1, 1)])[0] is None


def test_torso_rotation():
    frontal = body(WAIST)
    turned = [list(k) for k in frontal]
    turned[5][0], turned[6][0] = 0.48, 0.52      # shoulders nearly overlap
    assert hi.horizontal_angle({"keypoints": frontal}, [], None) == "frontal"
    assert hi.horizontal_angle({"keypoints": turned}, [], None) == "oblique"
    # A face turned to us outweighs the torso.
    assert hi.horizontal_angle({"keypoints": turned}, [{"pan_angle": 5}], None) == "frontal"


def test_faces_matched_to_the_person_whose_head_holds_them():
    persons = [{"bbox": (0.0, 0.0, 1.0, 1.0), "keypoints": [[0.8, 0.2, 0.9]] + [[0, 0, 0]] * 16},
               {"bbox": (0.0, 0.0, 0.5, 1.0), "keypoints": [[0.25, 0.2, 0.9]] + [[0, 0, 0]] * 16}]
    faces = [{"face_id": 0, "face_bbox": (0.2, 0.15, 0.3, 0.25)},
             {"face_id": 1, "face_bbox": (0.75, 0.15, 0.85, 0.25)}]
    m = hi.match_faces_to_persons(faces, persons)
    assert m[0] is persons[1] and m[1] is persons[0]
