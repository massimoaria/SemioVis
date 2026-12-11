"""Local ML models — fully offline inference with ONNX Runtime and OpenCV.

No torch, no ultralytics, no MediaPipe: every network is an ONNX file run by
onnxruntime (YOLOv8 detection and pose, FER+, MiDaS) or by OpenCV's built-in
YuNet face detector. All methods are synchronous and safe to call from
worker threads; routes run them off the event loop.

Models (see models/README.md for sources and licences):
    yolov8n.onnx              COCO objects              -> participants
    yolov8n-pose.onnx         persons + 17 keypoints    -> social distance, pose
    face_detection_yunet.onnx faces + 5 landmarks       -> gaze / head pose
    emotion-ferplus-8.onnx    8 facial expressions
    midas_v21_small_256.onnx  monocular relative depth
"""

from __future__ import annotations

import ast
import logging
import sys
import threading
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort

logger = logging.getLogger(__name__)

ANIMALS = frozenset({
    "bird", "cat", "dog", "horse", "sheep", "cow", "elephant", "bear", "zebra", "giraffe",
})
EMOTION_LABELS = ("neutral", "happiness", "surprise", "sadness",
                  "anger", "disgust", "fear", "contempt")


def get_model_dir() -> Path:
    """Model directory: inside the PyInstaller bundle when frozen, else backend/models."""
    if getattr(sys, "frozen", False):
        return Path(sys._MEIPASS) / "models"  # type: ignore[attr-defined]
    return Path(__file__).resolve().parent.parent / "models"


MODEL_DIR = get_model_dir()


def _session(path: Path) -> ort.InferenceSession:
    opts = ort.SessionOptions()
    opts.log_severity_level = 3
    return ort.InferenceSession(str(path), sess_options=opts,
                                providers=["CPUExecutionProvider"])


# ---------------------------------------------------------------------------
# YOLOv8 (exported to ONNX) — pre/post-processing in numpy
# ---------------------------------------------------------------------------

class _Yolo:
    """YOLOv8 detection or pose model exported with `yolo export format=onnx`.

    Output layout (batch 1): (4 + C, N) for detection, (4 + 1 + 51, N) for pose,
    with boxes as (cx, cy, w, h) in letterboxed input pixels.
    """

    def __init__(self, path: Path, pose: bool):
        self.sess = _session(path)
        self.pose = pose
        inp = self.sess.get_inputs()[0]
        self.input_name = inp.name
        self.size = int(inp.shape[2]) if isinstance(inp.shape[2], int) else 640
        meta = self.sess.get_modelmeta().custom_metadata_map
        self.names: dict[int, str] = ast.literal_eval(meta["names"]) if "names" in meta else {}

    def _letterbox(self, img_rgb: np.ndarray) -> tuple[np.ndarray, float, tuple[float, float]]:
        h, w = img_rgb.shape[:2]
        r = min(self.size / h, self.size / w)
        nw, nh = round(w * r), round(h * r)
        pad_w, pad_h = (self.size - nw) / 2, (self.size - nh) / 2
        resized = cv2.resize(img_rgb, (nw, nh), interpolation=cv2.INTER_LINEAR)
        top, left = round(pad_h - 0.1), round(pad_w - 0.1)
        canvas = np.full((self.size, self.size, 3), 114, dtype=np.uint8)
        canvas[top:top + nh, left:left + nw] = resized
        blob = canvas.astype(np.float32).transpose(2, 0, 1)[None] / 255.0
        return blob, r, (left, top)

    def __call__(self, img_rgb: np.ndarray, conf: float = 0.25, iou: float = 0.7,
                 max_det: int = 100) -> list[dict]:
        h, w = img_rgb.shape[:2]
        blob, r, (left, top) = self._letterbox(img_rgb)
        out = self.sess.run(None, {self.input_name: blob})[0][0].T  # (N, 4 + k)

        boxes_cxcywh = out[:, :4]
        if self.pose:
            scores = out[:, 4]
            classes = np.zeros(len(out), dtype=np.int64)
        else:
            cls_scores = out[:, 4:]
            classes = cls_scores.argmax(axis=1)
            scores = cls_scores[np.arange(len(out)), classes]

        keep = scores > conf
        if not keep.any():
            return []
        boxes_cxcywh, scores, classes, out = (
            boxes_cxcywh[keep], scores[keep], classes[keep], out[keep])

        xywh = np.column_stack([boxes_cxcywh[:, 0] - boxes_cxcywh[:, 2] / 2,
                                boxes_cxcywh[:, 1] - boxes_cxcywh[:, 3] / 2,
                                boxes_cxcywh[:, 2], boxes_cxcywh[:, 3]])
        # Class-aware NMS, as in ultralytics.
        idx = cv2.dnn.NMSBoxesBatched(xywh.tolist(), scores.tolist(), classes.tolist(),
                                      conf, iou)
        idx = np.array(idx, dtype=np.int64).reshape(-1)[:max_det]

        def to_norm_x(x):
            return np.clip((x - left) / r / w, 0.0, 1.0)

        def to_norm_y(y):
            return np.clip((y - top) / r / h, 0.0, 1.0)

        results = []
        for i in idx[np.argsort(-scores[idx])]:
            x, y, bw, bh = xywh[i]
            det = {
                "cls": int(classes[i]),
                "label": self.names.get(int(classes[i]), str(int(classes[i]))),
                "confidence": float(scores[i]),
                "bbox": [float(to_norm_x(x)), float(to_norm_y(y)),
                         float(to_norm_x(x + bw)), float(to_norm_y(y + bh))],
            }
            if self.pose:
                k = out[i, 5:].reshape(17, 3)
                det["keypoints"] = [[float(to_norm_x(kx)), float(to_norm_y(ky)), float(kc)]
                                    for kx, ky, kc in k]
            results.append(det)
        return results


# ---------------------------------------------------------------------------
# Model registry
# ---------------------------------------------------------------------------

class LocalModels:
    """Loaded once at startup and shared by all requests."""

    def __init__(self, model_dir: Path = MODEL_DIR):
        self.model_dir = model_dir
        self._detect: _Yolo | None = None
        self._pose: _Yolo | None = None
        self._yunet = None
        self._yunet_lock = threading.Lock()  # FaceDetectorYN keeps per-call state
        self._emotion: ort.InferenceSession | None = None
        self._depth: ort.InferenceSession | None = None

    def load(self) -> None:
        """Load every model that is present; log the ones that are missing."""
        d = self.model_dir
        self._detect = self._try(lambda: _Yolo(d / "yolov8n.onnx", pose=False), "yolov8n.onnx")
        self._pose = self._try(lambda: _Yolo(d / "yolov8n-pose.onnx", pose=True),
                               "yolov8n-pose.onnx")
        self._yunet = self._try(
            lambda: cv2.FaceDetectorYN.create(str(d / "face_detection_yunet.onnx"), "",
                                              (320, 320), 0.6, 0.3, 50),
            "face_detection_yunet.onnx")
        self._emotion = self._try(lambda: _session(d / "emotion-ferplus-8.onnx"),
                                  "emotion-ferplus-8.onnx")
        self._depth = self._try(lambda: _session(d / "midas_v21_small_256.onnx"),
                                "midas_v21_small_256.onnx")

    @staticmethod
    def _try(factory, name: str):
        try:
            model = factory()
            logger.info("Loaded model %s", name)
            return model
        except Exception as e:  # missing file or incompatible model
            logger.warning("Model %s unavailable: %s", name, e)
            return None

    @property
    def status(self) -> dict[str, bool]:
        return {
            "objects": self._detect is not None,
            "persons": self._pose is not None,
            "faces": self._yunet is not None,
            "emotions": self._emotion is not None,
            "depth": self._depth is not None,
        }

    # ----- Objects and persons -----

    def detect_objects(self, img_rgb: np.ndarray) -> list[dict]:
        """COCO objects as standardised participants (normalised bboxes)."""
        if self._detect is None:
            return []
        return [{
            "label": d["label"],
            "confidence": round(d["confidence"], 4),
            "bbox": d["bbox"],
            "is_human": d["label"] == "person",
            "is_animal": d["label"] in ANIMALS,
        } for d in self._detect(img_rgb)]

    def detect_persons(self, img_rgb: np.ndarray) -> list[dict]:
        """Person boxes with 17 COCO keypoints [x, y, confidence] (normalised)."""
        if self._pose is None:
            return []
        return [{
            "person_id": i,
            "bbox": d["bbox"],
            "keypoints": d["keypoints"],
            "confidence": round(d["confidence"], 4),
        } for i, d in enumerate(self._pose(img_rgb))]

    # ----- Faces -----

    def detect_faces(self, img_rgb: np.ndarray) -> list[dict]:
        """YuNet faces with approximate head pose and FER+ expressions."""
        if self._yunet is None:
            return []
        h, w = img_rgb.shape[:2]
        bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
        with self._yunet_lock:
            self._yunet.setInputSize((w, h))
            _, raw = self._yunet.detect(bgr)
        if raw is None:
            return []

        faces = []
        for row in raw:
            fx, fy, fw, fh = (float(v) for v in row[:4])
            if fw <= 1 or fh <= 1:
                continue
            face_bbox = [max(0.0, fx / w), max(0.0, fy / h),
                         min(1.0, (fx + fw) / w), min(1.0, (fy + fh) / h)]
            right_eye, left_eye, nose = (float(row[4]), float(row[5])), \
                (float(row[6]), float(row[7])), (float(row[8]), float(row[9]))
            pan, tilt, roll = estimate_head_pose_5pt(right_eye, left_eye, nose, fx, fy, fw, fh)
            faces.append({
                "face_id": len(faces),
                "face_bbox": face_bbox,
                "confidence": round(float(row[14]), 4),
                "pan_angle": pan,
                "tilt_angle": tilt,
                "roll_angle": roll,
                "gaze_type": "demand" if abs(pan) < 15 and abs(tilt) < 15 else "offer",
                "emotions": self._predict_emotions(img_rgb, face_bbox),
            })
        return faces

    def _predict_emotions(self, img_rgb: np.ndarray, face_bbox: list[float]) -> dict:
        """FER+ expression probabilities on the (slightly enlarged) face crop."""
        if self._emotion is None:
            return {}
        h, w = img_rgb.shape[:2]
        x1, y1, x2, y2 = (int(v * d) for v, d in zip(face_bbox, (w, h, w, h)))
        px, py = int((x2 - x1) * 0.1), int((y2 - y1) * 0.1)
        crop = img_rgb[max(0, y1 - py):min(h, y2 + py), max(0, x1 - px):min(w, x2 + px)]
        if crop.size == 0:
            return {}
        gray = cv2.cvtColor(cv2.resize(crop, (64, 64)), cv2.COLOR_RGB2GRAY)
        logits = self._emotion.run(None, {self._emotion.get_inputs()[0].name:
                                          gray.astype(np.float32)[None, None]})[0][0]
        probs = np.exp(logits - logits.max())
        probs /= probs.sum()
        return {label: round(float(p), 4) for label, p in zip(EMOTION_LABELS, probs)}

    # ----- Depth -----

    def estimate_depth(self, img_rgb: np.ndarray) -> np.ndarray | None:
        """MiDaS v2.1 small relative inverse depth, normalised to [0, 1] (1 = near).

        Returns None when the model is unavailable.
        """
        if self._depth is None:
            return None
        h, w = img_rgb.shape[:2]
        x = cv2.resize(img_rgb, (256, 256), interpolation=cv2.INTER_CUBIC).astype(np.float32)
        x = (x / 255.0 - np.array([0.485, 0.456, 0.406], np.float32)) \
            / np.array([0.229, 0.224, 0.225], np.float32)
        out = self._depth.run(None, {self._depth.get_inputs()[0].name:
                                     x.transpose(2, 0, 1)[None]})[0]
        depth = cv2.resize(np.squeeze(out).astype(np.float32), (w, h),
                           interpolation=cv2.INTER_LINEAR)
        lo, hi = float(depth.min()), float(depth.max())
        return (depth - lo) / (hi - lo) if hi - lo > 1e-9 else np.full_like(depth, 0.5)


def estimate_head_pose_5pt(right_eye, left_eye, nose, fx, fy, fw, fh) -> tuple[float, float, float]:
    """Approximate pan/tilt/roll (degrees) from YuNet's eye and nose landmarks.

    Pan: horizontal offset of the nose from the face-box centre. Tilt: vertical
    nose position relative to the eye line (0.2 of the face height is typical
    for a level head). Roll: slope of the eye line.
    """
    face_cx = fx + fw / 2
    eye_my = (right_eye[1] + left_eye[1]) / 2
    pan = (nose[0] - face_cx) / fw * 60
    tilt = ((nose[1] - eye_my) / fh - 0.2) * 50
    dx, dy = left_eye[0] - right_eye[0], left_eye[1] - right_eye[1]
    roll = float(np.degrees(np.arctan2(dy, dx))) if abs(dx) > 1 else 0.0
    return round(float(pan), 2), round(float(tilt), 2), round(roll, 2)
