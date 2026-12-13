"""Regression floor on the hand-annotated fixture set (tests/fixtures/annotated).

The set is small and single-coded, so the floor guards against regressions
rather than claiming accuracy; run tests/annotated_eval.py for the details.
"""

import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import annotated_eval  # noqa: E402

FLOOR = 0.75   # measured 58/72 = 81% with spectral saliency, verbal text included (2026-12-13)


def test_annotated_accuracy_floor():
    from core.local_models import LocalModels
    m = LocalModels()
    m.load()
    if not all(v for k, v in m.status.items() if k != "saliency"):
        pytest.skip("detection models not downloaded")
    result = annotated_eval.evaluate(m, "spectral")
    assert result["overall"] >= FLOOR, "\n".join(result["misses"])
