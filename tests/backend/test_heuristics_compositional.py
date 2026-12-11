"""Compositional rules on synthetic saliency maps and images (Ch. 6)."""

import cv2
import numpy as np
import pytest

from core.heuristics import compositional as hc

H, W = 90, 120


def blobs(*centres, sigma=8.0):
    """Saliency map with Gaussian blobs at normalised (x, y) centres."""
    yy, xx = np.mgrid[0:H, 0:W]
    sal = np.full((H, W), 0.02, np.float32)
    for cx, cy in centres:
        sal += np.exp(-((xx - cx * W) ** 2 + (yy - cy * H) ** 2) / (2 * sigma ** 2))
    return sal / sal.max()


def zones3x3(sal):
    out = []
    for r in range(3):
        for c in range(3):
            cell = sal[r * H // 3:(r + 1) * H // 3, c * W // 3:(c + 1) * W // 3]
            out.append({"row": r, "col": c, "visual_weight": float(cell.mean()),
                        "position_label": "center" if (r, c) == (1, 1) else "edge"})
    return out


def classify(sal):
    return hc.classify_composition(sal, zones3x3(sal))


def test_single_central_element_is_centred():
    c = classify(blobs((0.5, 0.5)))
    assert (c["composition_type"], c["centred_subtype"]) == ("centred", "centre_margin")


def test_elements_left_and_right_are_given_new():
    c = classify(blobs((0.15, 0.5), (0.85, 0.5)))
    assert c["composition_type"] == "polarized"
    assert c["polarization_axes"] == ["given_new"]
    assert hc.dominant_structure(c, blobs((0.15, 0.5), (0.85, 0.5))) == "given_new"


def test_element_on_top_is_ideal_real():
    sal = blobs((0.5, 0.12))
    c = classify(sal)
    assert c["composition_type"] == "polarized" and "ideal_real" in c["polarization_axes"]
    assert hc.dominant_structure(c, sal) == "ideal_real"


def test_three_separated_panels_are_a_triptych():
    sal = np.full((H, W), 0.02, np.float32)
    for x0 in (5, 45, 85):
        sal[10:80, x0:x0 + 30] = 1.0
    c = classify(sal)
    assert c["has_triptych"] and c["triptych_orientation"] == "horizontal"
    assert c["composition_type"] == "centred" and c["centred_subtype"] == "triptych"


def test_continuous_band_is_not_a_triptych():
    sal = np.full((H, W), 0.02, np.float32)
    sal[30:60, :] = 1.0
    assert not hc.is_triptych(sal.mean(axis=0))


def test_even_texture_has_no_axis():
    rng = np.random.default_rng(0)
    sal = rng.uniform(0.4, 0.6, (H, W)).astype(np.float32)
    c = classify(sal)
    assert c["composition_type"] == "polarized" and c["polarization_axes"] == []
    assert hc.dominant_structure(c, sal) == "mixed"


def path(*pts):
    return [{"x": x, "y": y} for x, y in pts]


@pytest.mark.parametrize("pts, direction, shape", [
    (((0.1, 0.5), (0.4, 0.5), (0.7, 0.52), (0.9, 0.5)), "ltr", "linear_lr"),
    (((0.9, 0.5), (0.6, 0.5), (0.3, 0.52), (0.1, 0.5)), "rtl", "linear_rl"),
    (((0.9, 0.5), (0.6, 0.5), (0.3, 0.52), (0.1, 0.5)), "ltr", "linear_rl"),
    (((0.5, 0.1), (0.52, 0.4), (0.5, 0.7), (0.48, 0.9)), "ltr", "linear_tb"),
    (((0.1, 0.1), (0.9, 0.15), (0.1, 0.8), (0.9, 0.85)), "ltr", "z_pattern"),
    (((0.5, 0.2), (0.8, 0.5), (0.5, 0.8), (0.2, 0.5), (0.45, 0.25)), "ltr", "circular"),
])
def test_reading_path_shapes(pts, direction, shape):
    assert hc.classify_reading_path(path(*pts), direction)["path_shape"] == shape


def test_colour_break_between_halves():
    img = np.zeros((60, 120, 3), np.uint8)
    img[:, :60] = (220, 30, 30)
    img[:, 60:] = (30, 30, 220)
    breaks, cont, _ = hc.colour_links(img, 1, 2)
    assert (breaks, cont) == (1, 0)


def test_uniform_colour_is_continuous():
    img = np.full((90, 90, 3), 128, np.uint8)
    breaks, cont, _ = hc.colour_links(img, 3, 3)
    assert breaks == 0 and cont == 12


def test_repeated_shape_in_two_zones_rhymes():
    img = np.full((90, 180), 255, np.uint8)
    cv2.circle(img, (45, 45), 25, 0, 3)
    cv2.circle(img, (135, 45), 18, 0, 3)
    assert hc.shape_rhymes(img, 1, 2) >= 1


def test_different_shapes_do_not_rhyme():
    img = np.full((90, 180), 255, np.uint8)
    cv2.circle(img, (45, 45), 25, 0, 3)
    cv2.line(img, (100, 20), (170, 70), 0, 3)
    assert hc.shape_rhymes(img, 1, 2) == 0
