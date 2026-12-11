"""Representational rules on hand-built detections (Ch. 2-3)."""

from core.heuristics import representational as hr


def part(label, box):
    return {"label": label, "bbox": box, "confidence": 0.9}


def arm_person(box, shoulder, elbow, wrist):
    kps = [[0, 0, 0.0]] * 17
    kps = [list(k) for k in kps]
    kps[6], kps[8], kps[10] = [*shoulder, 0.9], [*elbow, 0.9], [*wrist, 0.9]   # right arm
    return {"bbox": box, "keypoints": kps}


A = (0.05, 0.2, 0.3, 0.9)
B = (0.65, 0.2, 0.9, 0.9)


def run(vectors, participants):
    hr.link_vectors(vectors, [p["bbox"] for p in participants])
    return hr.classify(vectors, participants)


def test_extended_arm_reaching_another_participant_is_transactional():
    ps = [part("person", A), part("person", B)]
    arm = hr.limb_vectors(arm_person(A, (0.2, 0.4), (0.25, 0.42), (0.3, 0.44)), 0)
    r = run(arm, ps)
    assert (r["structure_type"], r["narrative_subtype"]) == ("narrative", "transactional")
    assert r["roles"] == [["Actor"], ["Goal"]]


def test_bent_or_hanging_arm_is_no_vector():
    bent = arm_person(A, (0.2, 0.4), (0.25, 0.5), (0.2, 0.6))
    hanging = arm_person(A, (0.2, 0.4), (0.2, 0.55), (0.2, 0.7))
    assert hr.limb_vectors(bent, 0) == [] and hr.limb_vectors(hanging, 0) == []


def test_arm_reaching_nothing_is_non_transactional():
    ps = [part("person", A)]
    arm = hr.limb_vectors(arm_person(A, (0.2, 0.4), (0.25, 0.42), (0.3, 0.44)), 0)
    r = run(arm, ps)
    assert r["narrative_subtype"] == "non_transactional"
    assert r["roles"] == [["Actor"]]


def face(box, pan, tilt=0.0):
    return {"face_bbox": box, "pan_angle": pan, "tilt_angle": tilt}


def test_eyeline_meeting_a_participant_is_reactional():
    ps = [part("person", A), part("cup", (0.6, 0.25, 0.7, 0.35))]
    gv = hr.gaze_vector(face((0.12, 0.22, 0.22, 0.34), pan=60), 0)
    r = run([gv], ps)
    assert r["narrative_subtype"] == "reactional"
    assert r["roles"] == [["Reacter"], ["Phenomenon"]]


def test_eyeline_looking_away_from_everyone_is_not_reactional():
    ps = [part("person", A), part("cup", (0.6, 0.25, 0.7, 0.35))]
    gv = hr.gaze_vector(face((0.12, 0.22, 0.22, 0.34), pan=-60), 0)
    assert run([gv], ps)["narrative_subtype"] == "non_transactional"


def test_face_turned_to_viewer_emits_no_eyeline():
    assert hr.gaze_vector(face((0.1, 0.1, 0.2, 0.2), pan=5), 0) is None


def test_mutual_vectors_are_bidirectional():
    ps = [part("person", A), part("person", B)]
    v = [hr.gaze_vector(face((0.12, 0.22, 0.22, 0.34), pan=60), 0),
         hr.gaze_vector(face((0.72, 0.22, 0.82, 0.34), pan=-60), 1)]
    assert run(v, ps)["narrative_subtype"] == "bidirectional"


def test_structural_lines_are_not_vectors():
    lines = [{"x1": 0, "y1": 0.5, "x2": 1, "y2": 0.5, "angle": 0.0},
             {"x1": 0.5, "y1": 0, "x2": 0.5, "y2": 1, "angle": 90.0},
             {"x1": 0.1, "y1": 0.1, "x2": 0.6, "y2": 0.6, "angle": 45.0}]
    assert [v["direction"] for v in hr.line_vectors(lines)] == ["diagonal"]


def test_no_vectors_means_conceptual():
    r = run([], [part("vase", (0.3, 0.2, 0.7, 0.9))])
    assert (r["structure_type"], r["conceptual_subtype"]) == ("conceptual", "symbolic")
    assert r["roles"] == [["Carrier"]]


def test_aligned_row_of_same_things_is_classificational():
    row = [part("bottle", (x, 0.4, x + 0.1, 0.6)) for x in (0.1, 0.3, 0.5, 0.7)]
    assert hr.conceptual_subtype(row) == "classificational"


def test_scattered_things_are_not_a_taxonomy():
    scattered = [part("bottle", b) for b in
                 [(0.1, 0.1, 0.2, 0.2), (0.5, 0.6, 0.6, 0.7), (0.8, 0.3, 0.9, 0.4)]]
    assert hr.conceptual_subtype(scattered) == "symbolic"


def test_whole_containing_parts_is_analytical():
    ps = [part("car", (0.1, 0.1, 0.9, 0.9)), part("wheel", (0.15, 0.6, 0.3, 0.85)),
          part("wheel", (0.7, 0.6, 0.85, 0.85))]
    r = run([], ps)
    assert r["conceptual_subtype"] == "analytical"
    assert r["roles"][0] == ["Carrier"]


def test_vector_reaching_a_goal_from_no_participant_is_an_event():
    ps = [part("person", A), part("car", B)]
    v = [{**hr._vector(0.4, 0.5, 0.7, 0.5, "line"), "strength": 1.0,
          "from_participant": None, "to_participant": 1}]
    r = hr.classify(v, ps)
    assert (r["structure_type"], r["narrative_subtype"]) == ("narrative", "event")
    assert r["roles"] == [[], ["Goal"]]
