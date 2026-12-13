"""Verbal text in the image: PP-OCRv6 (small) detection and recognition.

Two ONNX files run by onnxruntime, with the pre- and post-processing written
here in numpy/OpenCV so that no OCR package is needed (RapidOCR would pull in
Shapely/GEOS, LGPL). The steps follow PaddleOCR's DB detector and CTC
recogniser (Apache-2.0) and RapidOCR's settings for PP-OCRv6:

    detection   short side scaled up to >= 736 px, sides a multiple of 32,
                (x/255 - 0.5)/0.5, BGR; probability map > 0.3, 2x2 dilation,
                box score >= 0.5, boxes enlarged by area * 1.6 / perimeter
    recognition each box warped upright, height 48, same normalisation;
                greedy CTC decoding, the character set read from the model's
                metadata (18,708 characters, 50 languages)

Weights: PaddlePaddle PP-OCRv6 small, Apache-2.0, as packaged by RapidOCR
(see models/README.md). The component is optional: without the files the
app simply finds no text.
"""

from __future__ import annotations

import logging
import math
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort

logger = logging.getLogger(__name__)

DET_FILE = "ppocrv6_det_small.onnx"
REC_FILE = "ppocrv6_rec_small.onnx"

# Implementation choices (RapidOCR defaults for PP-OCRv6 unless noted)
DET_MIN_SIDE = 736
DET_MAX_SIDE = 2400          # ours: caps memory on very elongated images
BIN_THRESH = 0.3
BOX_THRESH = 0.5
UNCLIP_RATIO = 1.6
MIN_BOX_SIDE = 3
REC_HEIGHT = 48
REC_BATCH = 6
MIN_TEXT_CONF = 0.5          # ours: recognised strings below this are dropped


def _session(path: Path) -> ort.InferenceSession:
    opts = ort.SessionOptions()
    opts.log_severity_level = 3
    return ort.InferenceSession(str(path), sess_options=opts, providers=["CPUExecutionProvider"])


def _normalise(img_bgr: np.ndarray) -> np.ndarray:
    x = img_bgr.astype(np.float32) / 255.0
    return ((x - 0.5) / 0.5).transpose(2, 0, 1)


def det_size(h: int, w: int) -> tuple[int, int]:
    """Detector input size: short side at least DET_MIN_SIDE, long side capped, multiples of 32."""
    ratio = DET_MIN_SIDE / min(h, w) if min(h, w) < DET_MIN_SIDE else 1.0
    if max(h, w) * ratio > DET_MAX_SIDE:
        ratio = DET_MAX_SIDE / max(h, w)
    rh = max(32, int(round(h * ratio / 32) * 32))
    rw = max(32, int(round(w * ratio / 32) * 32))
    return rh, rw


def order_box(points: np.ndarray) -> tuple[np.ndarray, float]:
    """Corners of a minimum-area rectangle as top-left, top-right, bottom-right, bottom-left, and its short side."""
    rect = cv2.minAreaRect(points.astype(np.float32))
    pts = sorted(cv2.boxPoints(rect).tolist(), key=lambda p: p[0])
    left = sorted(pts[:2], key=lambda p: p[1])
    right = sorted(pts[2:], key=lambda p: p[1])
    box = np.array([left[0], right[0], right[1], left[1]], dtype=np.float32)
    return box, float(min(rect[1]))


def box_score(prob: np.ndarray, box: np.ndarray) -> float:
    """Mean probability inside the box ("fast" score)."""
    h, w = prob.shape
    xmin = int(np.clip(np.floor(box[:, 0].min()), 0, w - 1))
    xmax = int(np.clip(np.ceil(box[:, 0].max()), 0, w - 1))
    ymin = int(np.clip(np.floor(box[:, 1].min()), 0, h - 1))
    ymax = int(np.clip(np.ceil(box[:, 1].max()), 0, h - 1))
    mask = np.zeros((ymax - ymin + 1, xmax - xmin + 1), dtype=np.uint8)
    shifted = box - np.array([xmin, ymin], dtype=np.float32)
    cv2.fillPoly(mask, [shifted.astype(np.int32)], 1)
    return float(cv2.mean(prob[ymin:ymax + 1, xmin:xmax + 1], mask)[0])


def unclip(box: np.ndarray, ratio: float = UNCLIP_RATIO) -> np.ndarray:
    """Enlarge a rectangle by distance area * ratio / perimeter on every side
    (what pyclipper's polygon offset does for a rectangle, without pyclipper)."""
    area = abs(cv2.contourArea(box))
    perimeter = cv2.arcLength(box, True)
    if perimeter <= 0:
        return box
    d = area * ratio / perimeter
    (cx, cy), (w, h), angle = cv2.minAreaRect(box)
    return cv2.boxPoints(((cx, cy), (w + 2 * d, h + 2 * d), angle)).astype(np.float32)


def boxes_from_map(prob: np.ndarray, out_w: int, out_h: int) -> list[tuple[np.ndarray, float]]:
    """DB post-processing: text boxes (in output pixels) and their scores."""
    mask = cv2.dilate((prob > BIN_THRESH).astype(np.uint8), np.ones((2, 2), np.uint8))
    contours, _ = cv2.findContours(mask * 255, cv2.RETR_LIST, cv2.CHAIN_APPROX_SIMPLE)
    h, w = prob.shape
    out = []
    for c in contours[:1000]:
        box, short = order_box(c.reshape(-1, 2))
        if short < MIN_BOX_SIDE:
            continue
        score = box_score(prob, box)
        if score < BOX_THRESH:
            continue
        box, short = order_box(unclip(box))
        if short < MIN_BOX_SIDE + 2:
            continue
        box[:, 0] = np.clip(np.round(box[:, 0] / w * out_w), 0, out_w)
        box[:, 1] = np.clip(np.round(box[:, 1] / h * out_h), 0, out_h)
        out.append((box, score))
    # reading order: top to bottom, then left to right
    out.sort(key=lambda b: (round(float(b[0][:, 1].min()) / 10), float(b[0][:, 0].min())))
    return out


def crop_upright(img: np.ndarray, box: np.ndarray) -> np.ndarray:
    """Warp a box to an axis-aligned crop; tall crops are turned (vertical text)."""
    w = int(max(np.linalg.norm(box[0] - box[1]), np.linalg.norm(box[2] - box[3])))
    h = int(max(np.linalg.norm(box[0] - box[3]), np.linalg.norm(box[1] - box[2])))
    w, h = max(w, 1), max(h, 1)
    dst = np.array([[0, 0], [w, 0], [w, h], [0, h]], dtype=np.float32)
    m = cv2.getPerspectiveTransform(box.astype(np.float32), dst)
    crop = cv2.warpPerspective(img, m, (w, h), borderMode=cv2.BORDER_REPLICATE, flags=cv2.INTER_CUBIC)
    if h / w >= 1.5:
        crop = np.rot90(crop)
    return crop


def ctc_decode(probs: np.ndarray, charset: list[str]) -> tuple[str, float]:
    """Greedy CTC: best class per step, repeats merged, blanks (index 0) dropped.
    Confidence is the mean probability of the kept characters."""
    idx = probs.argmax(axis=1)
    conf = probs.max(axis=1)
    keep = [t for t in range(len(idx)) if idx[t] != 0 and (t == 0 or idx[t] != idx[t - 1])]
    if not keep:
        return "", 0.0
    text = "".join(charset[idx[t]] if idx[t] < len(charset) else "" for t in keep)
    return text, float(np.mean(conf[keep]))


class Ocr:
    """PP-OCRv6 small: call with an RGB image, get text blocks."""

    def __init__(self, model_dir: Path):
        self.det = _session(model_dir / DET_FILE)
        self.rec = _session(model_dir / REC_FILE)
        chars = self.rec.get_modelmeta().custom_metadata_map.get("character")
        if not chars:
            raise ValueError("recognition model has no character set in its metadata")
        # class 0 is the CTC blank; the last class is a space
        self.charset = ["", *chars.split("\n"), " "]
        self._det_in = self.det.get_inputs()[0].name
        self._rec_in = self.rec.get_inputs()[0].name

    def detect(self, img_bgr: np.ndarray) -> list[tuple[np.ndarray, float]]:
        h, w = img_bgr.shape[:2]
        rh, rw = det_size(h, w)
        x = _normalise(cv2.resize(img_bgr, (rw, rh)))[None]
        prob = self.det.run(None, {self._det_in: x})[0][0, 0]
        return boxes_from_map(prob, w, h)

    def recognise(self, crops: list[np.ndarray]) -> list[tuple[str, float]]:
        out: list[tuple[str, float]] = [("", 0.0)] * len(crops)
        order = sorted(range(len(crops)), key=lambda i: crops[i].shape[1] / crops[i].shape[0])
        for start in range(0, len(order), REC_BATCH):
            batch = order[start:start + REC_BATCH]
            ratio = max(crops[i].shape[1] / crops[i].shape[0] for i in batch)
            width = max(int(math.ceil(REC_HEIGHT * ratio)), REC_HEIGHT)
            x = np.zeros((len(batch), 3, REC_HEIGHT, width), dtype=np.float32)
            for k, i in enumerate(batch):
                c = crops[i]
                rw = min(width, int(math.ceil(REC_HEIGHT * c.shape[1] / c.shape[0])))
                x[k, :, :, :rw] = _normalise(cv2.resize(c, (rw, REC_HEIGHT)))
            probs = self.rec.run(None, {self._rec_in: x})[0]
            for k, i in enumerate(batch):
                out[i] = ctc_decode(probs[k], self.charset)
        return out

    def __call__(self, img_rgb: np.ndarray) -> list[dict]:
        """Text blocks: box (normalised x1, y1, x2, y2), corners, string, scores."""
        img = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
        h, w = img.shape[:2]
        found = self.detect(img)
        if not found:
            return []
        texts = self.recognise([crop_upright(img, b) for b, _ in found])
        blocks = []
        for (box, det_score), (text, conf) in zip(found, texts):
            text = text.strip()
            if not text or conf < MIN_TEXT_CONF:
                continue
            xs, ys = box[:, 0] / w, box[:, 1] / h
            blocks.append({
                "bbox": [round(float(xs.min()), 4), round(float(ys.min()), 4),
                         round(float(xs.max()), 4), round(float(ys.max()), 4)],
                "quad": [[round(float(x), 4), round(float(y), 4)] for x, y in zip(xs, ys)],
                "text": text,
                "confidence": round(conf, 3),
                "det_score": round(det_score, 3),
            })
        return blocks
