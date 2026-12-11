"""Compositional meaning (Ch. 6): composition type, framing, reading path."""

from __future__ import annotations

import itertools

import cv2
import numpy as np

CENTRE_RATIO = 1.4       # centre cell vs periphery mean saliency -> centred
AXIS_LATERAL = 1.1       # outer third vs middle third -> elements are placed laterally
AXIS_ASYM = 0.2          # |left - right| / (left + right) -> one side dominates
DELTA_E_BREAK = 25.0     # CIELAB difference between neighbouring zones: discontinuity
DELTA_E_RHYME = 10.0     # ... and continuity (colour shared across zones)
SHAPE_RHYME = 0.05       # cv2.matchShapes (Hu moments) distance for a formal rhyme


def thirds(profile: np.ndarray) -> tuple[float, float, float]:
    n = len(profile)
    a, b = n // 3, 2 * n // 3
    return float(profile[:a].mean()), float(profile[a:b].mean()), float(profile[b:].mean())


def centre_ratio(sal: np.ndarray) -> float:
    """Mean saliency of the central cell (middle third of both axes) over the rest."""
    h, w = sal.shape
    mask = np.zeros_like(sal, dtype=bool)
    mask[h // 3: 2 * h // 3, w // 3: 2 * w // 3] = True
    return float(sal[mask].mean() / (sal[~mask].mean() + 1e-9))


def is_triptych(profile: np.ndarray) -> bool:
    """Three salient bands separated by two valleys (pp.197-199).

    All three panel means within a factor 0.6 of each other, and the profile
    around each boundary (1/3, 2/3, +/- 1/12) dropping below 0.75 of the
    weaker neighbouring panel.
    """
    p = cv2.GaussianBlur(profile.astype(np.float32).reshape(1, -1), (0, 0), max(1.0, len(profile) / 60))[0]
    n = len(p)
    panels = thirds(p)
    if min(panels) < 0.6 * max(panels):
        return False
    for k, (left, right) in ((1, panels[:2]), (2, panels[1:])):
        c, r = k * n // 3, max(1, n // 12)
        if p[max(0, c - r): c + r].min() > 0.75 * min(left, right):
            return False
    return True


def triptych_from_frames(frame_lines: list[dict]) -> str | None:
    """Three framed panels: two long dividing lines at ~1/4..1/2 and ~1/2..3/4.

    Triptychs are often physically framed (pp.197-199): two vertical lines
    spanning most of the height split the image into three panels (or two
    horizontal lines, for a vertical triptych).
    """
    for orient, pos, span in (("horizontal", "x", "y"), ("vertical", "y", "x")):
        cuts = [(ln[pos + "1"] + ln[pos + "2"]) / 2 for ln in frame_lines
                if abs(ln[span + "2"] - ln[span + "1"]) >= 0.6]
        first = any(0.15 <= c <= 0.45 for c in cuts)
        second = any(0.55 <= c <= 0.85 for c in cuts)
        if first and second:
            return orient
    return None


def classify_composition(sal: np.ndarray, zones: list[dict], frame_lines=()) -> dict:
    """Centred or polarized, then subtypes and axes (Fig. 6.21, p.210).

    Centred: the central cell holds clearly more salience than the periphery.
    A polarized axis exists when salience sits in an outer third (elements
    placed to the sides rather than in the middle) or one side dominates.
    """
    cols, rows = sal.mean(axis=0), sal.mean(axis=1)
    L, C, R = thirds(cols)
    T, M, B = thirds(rows)
    axes = []
    if max(L, R) > AXIS_LATERAL * C or abs(L - R) / (L + R + 1e-9) > AXIS_ASYM:
        axes.append("given_new")
    if max(T, B) > AXIS_LATERAL * M or abs(T - B) / (T + B + 1e-9) > AXIS_ASYM:
        axes.append("ideal_real")

    triptych = triptych_from_frames(list(frame_lines))
    if triptych:
        pass
    elif is_triptych(cols):
        triptych = "horizontal"
    elif is_triptych(rows):
        triptych = "vertical"

    ratio = centre_ratio(sal)
    out = {"composition_type": "polarized", "centred_subtype": None,
           "polarization_axes": axes, "has_triptych": triptych is not None,
           "triptych_orientation": triptych, "centre_ratio": round(ratio, 3)}
    if ratio > CENTRE_RATIO or triptych:
        out["composition_type"] = "centred"
        out["polarization_axes"] = None
        if triptych:
            out["centred_subtype"] = "triptych"
        else:
            # Circular: margins evenly filled around the centre, not empty.
            margin = [z["visual_weight"] for z in zones if z.get("position_label") != "center"]
            centre = [z["visual_weight"] for z in zones if z.get("position_label") == "center"]
            cv = np.std(margin) / (np.mean(margin) + 1e-9) if margin else 1.0
            filled = bool(margin and centre) and np.mean(margin) >= 0.5 * centre[0]
            out["centred_subtype"] = ("circular" if len(margin) >= 8 and cv < 0.25 and filled
                                      else "centre_margin")
    return out


def dominant_structure(comp: dict, sal: np.ndarray) -> str:
    if comp["has_triptych"]:
        return "triptych"
    if comp["composition_type"] == "centred":
        return comp["centred_subtype"] or "centre_margin"
    axes = comp["polarization_axes"] or []
    if len(axes) == 1:
        return axes[0]
    if not axes:
        return "mixed"
    L, _, R = thirds(sal.mean(axis=0))
    T, _, B = thirds(sal.mean(axis=1))
    return "given_new" if abs(L - R) >= abs(T - B) else "ideal_real"


# ----- Reading path (pp.204-208) -----

def classify_reading_path(waypoints: list[dict], reading_direction: str = "ltr") -> dict:
    """Shape of the path through salience peaks, in order of salience.

    `linear_lr` / `linear_rl` / `linear_tb` when the path keeps one direction;
    the horizontal direction is judged against the culture's reading
    direction (RTL reverses Given/New, p.181).
    """
    out = {"waypoints": waypoints, "path_shape": "irregular", "is_linear": False}
    if len(waypoints) < 2:
        return out
    pts = [(w["x"], w["y"]) for w in waypoints]
    steps = list(zip(pts, pts[1:]))
    n = len(steps)
    right = sum(b[0] > a[0] for a, b in steps) / n
    left = sum(b[0] < a[0] for a, b in steps) / n
    down = sum(b[1] > a[1] for a, b in steps) / n
    turns = sum((b[0] > a[0]) != (c[0] > b[0]) for a, b, c in zip(pts, pts[1:], pts[2:]))
    travel_x = sum(abs(b[0] - a[0]) for a, b in steps)
    travel_y = sum(abs(b[1] - a[1]) for a, b in steps)
    horizontal, vertical = travel_y < 0.6 * travel_x, travel_x < 0.6 * travel_y
    forward, fwd_label = (right, "linear_lr") if reading_direction == "ltr" else (left, "linear_rl")
    if forward > 0.75 and horizontal:
        out.update(path_shape=fwd_label, is_linear=True)
    elif max(right, left) > 0.75 and horizontal:
        out.update(path_shape="linear_rl" if left > right else "linear_lr", is_linear=True)
    elif down > 0.75 and vertical:
        out.update(path_shape="linear_tb", is_linear=True)
    elif turns >= 2 and down > 0.5:
        out["path_shape"] = "z_pattern"
    elif len(pts) >= 4 and np.hypot(pts[0][0] - pts[-1][0], pts[0][1] - pts[-1][1]) < 0.2:
        out["path_shape"] = "circular"
    return out


# ----- Framing (pp.203-204) -----

def zone_lab_means(img_rgb: np.ndarray, n_rows: int, n_cols: int) -> dict[tuple[int, int], np.ndarray]:
    lab = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2LAB).astype(np.float32)
    # OpenCV 8-bit LAB: L in 0..255 (scale 100/255), a and b offset by 128.
    lab[..., 0] *= 100.0 / 255.0
    lab[..., 1:] -= 128.0
    h, w = lab.shape[:2]
    return {(r, c): lab[r * h // n_rows:(r + 1) * h // n_rows,
                        c * w // n_cols:(c + 1) * w // n_cols].reshape(-1, 3).mean(axis=0)
            for r in range(n_rows) for c in range(n_cols)}


def neighbours(n_rows: int, n_cols: int):
    for r in range(n_rows):
        for c in range(n_cols):
            if c + 1 < n_cols:
                yield (r, c), (r, c + 1)
            if r + 1 < n_rows:
                yield (r, c), (r + 1, c)


def colour_links(img_rgb: np.ndarray, n_rows: int, n_cols: int) -> tuple[int, int, list[float]]:
    """(discontinuities, continuities, delta-E list) between adjacent zones."""
    means = zone_lab_means(img_rgb, n_rows, n_cols)
    des = [float(np.linalg.norm(means[a] - means[b])) for a, b in neighbours(n_rows, n_cols)]
    return (sum(d > DELTA_E_BREAK for d in des), sum(d < DELTA_E_RHYME for d in des), des)


def shape_rhymes(img_gray: np.ndarray, n_rows: int, n_cols: int, per_zone: int = 3) -> int:
    """Pairs of similar outlines (Hu-moment distance) in different zones."""
    h, w = img_gray.shape
    edges = cv2.Canny(cv2.GaussianBlur(img_gray, (5, 5), 0), 50, 150)
    edges = cv2.dilate(edges, None)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    min_area = h * w / (n_rows * n_cols) * 0.01
    by_zone: dict[tuple[int, int], list] = {}
    for c in contours:
        area = cv2.contourArea(c)
        if area < min_area:
            continue
        x, y, bw, bh = cv2.boundingRect(c)
        key = (min(n_rows - 1, (y + bh // 2) * n_rows // h), min(n_cols - 1, (x + bw // 2) * n_cols // w))
        by_zone.setdefault(key, []).append((area, c))
    shapes = [(k, c) for k, lst in by_zone.items()
              for _, c in sorted(lst, key=lambda t: -t[0])[:per_zone]]
    return sum(1 for (ka, a), (kb, b) in itertools.combinations(shapes, 2)
               if ka != kb and cv2.matchShapes(a, b, cv2.CONTOURS_MATCH_I1, 0) < SHAPE_RHYME)


def framing_scores(framing_score: float, empty_regions: int, discontinuities: int,
                   continuities: int, crossing_vectors: int, rhymes: int, n_pairs: int) -> tuple[float, float]:
    """Disconnection and connection in [0, 1] from the counted means."""
    n_pairs = max(1, n_pairs)
    disc = 0.4 * framing_score + 0.3 * min(1.0, empty_regions / 3) + 0.3 * discontinuities / n_pairs
    conn = 0.5 * continuities / n_pairs + 0.25 * min(1.0, crossing_vectors / 10) + 0.25 * min(1.0, rhymes / 5)
    return round(min(1.0, disc), 3), round(min(1.0, conn), 3)
