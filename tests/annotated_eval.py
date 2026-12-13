"""Score the app's labels against the hand-annotated fixture set.

Run:  python tests/annotated_eval.py [--saliency spectral|itti|learned]
Each annotated field lists the acceptable values; the score is the share
of annotated fields the app gets right, per field and overall.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from unittest import mock

import cv2

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = ROOT / "tests" / "fixtures" / "annotated"
sys.path.insert(0, str(ROOT / "backend"))

FAKE_ID = "00000000-0000-0000-0000-000000000000"


def predict(img_rgb, models, saliency: str = "spectral") -> dict:
    """The labels the app gives one image, flattened to annotation fields."""
    from api.routes import compositional as C
    from api.routes import interactive as I
    from api.routes import representational as R

    with mock.patch.object(R, "load_image", lambda _i: img_rgb), \
         mock.patch.object(I, "load_image", lambda _i: img_rgb), \
         mock.patch.object(C, "load_image", lambda _i: img_rgb):
        rep = R._compute(FAKE_ID, models)
        it = I._compute(FAKE_ID, "naturalistic", models)
        co = C._compute(C.CompositionalRequest(image_id=FAKE_ID, saliency_method=saliency), models)

    faces = it["faces_out"]
    out = {
        "structure_type": rep["structure_type"],
        "narrative_subtype": rep["narrative_subtype"],
        "conceptual_subtype": rep["conceptual_subtype"],
        "vertical_angle": it["vertical_angle"],
        "horizontal_angle": it["horizontal_angle"],
        "composition_type": co["composition_type"],
        "has_triptych": co["has_triptych"],
        "triptych_orientation": co["triptych_orientation"],
        "polarization_axes_has": co["polarization_axes"] or [],
    }
    v = co.get("verbal_text") or {}
    if v.get("has_text"):
        for k in ("ideal_real", "given_new", "framing", "salience"):
            out[f"text_{k}"] = v.get(k)
    if faces:
        demand = sum(f.gaze_type == "demand" for f in faces)
        out["gaze"] = "demand" if demand > len(faces) / 2 else "offer"
        main = max(faces, key=lambda f: f.face_bbox[3] - f.face_bbox[1])
        out["shot"], out["social_distance"] = main.shot_type, main.social_distance
    elif it["main_shot"]:
        from core.heuristics.interactive import social_distance
        out["shot"], out["social_distance"] = it["main_shot"], social_distance(it["main_shot"])
    return out


def score(expected: dict, predicted: dict) -> dict[str, bool]:
    res = {}
    for field, ok in expected.items():
        got = predicted.get(field)
        res[field] = any(v in got for v in ok) if field == "polarization_axes_has" else got in ok
    return res


def evaluate(models, saliency: str = "spectral", verbose: bool = False) -> dict:
    ann = json.loads((FIXTURES / "annotations.json").read_text())["images"]
    per_field: dict[str, list[bool]] = defaultdict(list)
    misses = []
    for name, meta in ann.items():
        img = cv2.cvtColor(cv2.imread(str(FIXTURES / name)), cv2.COLOR_BGR2RGB)
        pred = predict(img, models, saliency)
        for field, ok in score(meta["expected"], pred).items():
            per_field[field].append(ok)
            if not ok:
                misses.append(f"{name}: {field} expected {meta['expected'][field]} got {pred.get(field)!r}")
    total = [x for v in per_field.values() for x in v]
    result = {"overall": sum(total) / len(total), "n": len(total),
              "fields": {f: (sum(v), len(v)) for f, v in sorted(per_field.items())},
              "misses": misses}
    if verbose:
        print(f"overall {sum(total)}/{len(total)} = {result['overall']:.0%}  (saliency: {saliency})")
        for f, (k, n) in result["fields"].items():
            print(f"  {f:22s} {k}/{n}")
        print("misses:")
        for m in misses:
            print("  " + m)
    return result


if __name__ == "__main__":
    import logging
    logging.disable(logging.INFO)
    ap = argparse.ArgumentParser()
    ap.add_argument("--saliency", default="spectral")
    args = ap.parse_args()
    from core.local_models import LocalModels
    m = LocalModels()
    m.load()
    evaluate(m, args.saliency, verbose=True)
