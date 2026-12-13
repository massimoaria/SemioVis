"""Local ML models — fully offline inference with ONNX Runtime and OpenCV.

No torch, no ultralytics, no MediaPipe: every network is an ONNX file run by
onnxruntime (YOLOX, RTMO, FER+, MiDaS) or by OpenCV's built-in YuNet face
detector. All weights are under permissive licences (Apache-2.0 / MIT). All methods are synchronous and safe to call from
worker threads; routes run them off the event loop.

Models (see models/README.md for sources and licences):
    yolox_s.onnx              COCO objects              -> participants
    rtmo_s.onnx               persons + 17 keypoints    -> social distance, pose
    face_detection_yunet.onnx faces + 5 landmarks       -> gaze / head pose
    emotion-ferplus-8.onnx    8 facial expressions
    midas_v21_small_256.onnx  monocular relative depth
    unisal_salicon.onnx       learned visual saliency (UNISAL, Apache-2.0)
    ppocrv6_{det,rec}_small   verbal text: boxes and strings (PP-OCRv6, Apache-2.0; core/ocr.py)
"""

from __future__ import annotations

import logging
import sys
import threading
from pathlib import Path

import cv2
import numpy as np

from core.heuristics.interactive import gaze_type, head_pose_5pt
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
# YOLOX (objects) and RTMO (persons + keypoints) — pre/post-processing in numpy
# Both take a BGR, top-left letterboxed 640x640 image padded with 114 and no
# normalisation (YOLOX 0.1.1rc0 ONNX release; MMPose RTMO deploy pipeline).
# ---------------------------------------------------------------------------

COCO_CLASSES = (
    "person", "bicycle", "car", "motorcycle", "airplane", "bus", "train", "truck", "boat",
    "traffic light", "fire hydrant", "stop sign", "parking meter", "bench", "bird", "cat",
    "dog", "horse", "sheep", "cow", "elephant", "bear", "zebra", "giraffe", "backpack",
    "umbrella", "handbag", "tie", "suitcase", "frisbee", "skis", "snowboard", "sports ball",
    "kite", "baseball bat", "baseball glove", "skateboard", "surfboard", "tennis racket",
    "bottle", "wine glass", "cup", "fork", "knife", "spoon", "bowl", "banana", "apple",
    "sandwich", "orange", "broccoli", "carrot", "hot dog", "pizza", "donut", "cake", "chair",
    "couch", "potted plant", "bed", "dining table", "toilet", "tv", "laptop", "mouse",
    "remote", "keyboard", "cell phone", "microwave", "oven", "toaster", "sink",
    "refrigerator", "book", "clock", "vase", "scissors", "teddy bear", "hair drier",
    "toothbrush",
)


class _Letterboxed:
    """Shared ONNX session with top-left letterbox preprocessing."""

    def __init__(self, path: Path):
        self.sess = _session(path)
        inp = self.sess.get_inputs()[0]
        self.input_name = inp.name
        self.size = inp.shape[2] if isinstance(inp.shape[2], int) else 640

    def _run(self, img_rgb: np.ndarray) -> tuple[list[np.ndarray], float]:
        h, w = img_rgb.shape[:2]
        r = min(self.size / h, self.size / w)
        nw, nh = int(w * r), int(h * r)
        canvas = np.full((self.size, self.size, 3), 114, dtype=np.uint8)
        canvas[:nh, :nw] = cv2.resize(cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR), (nw, nh),
                                      interpolation=cv2.INTER_LINEAR)
        blob = np.ascontiguousarray(canvas.transpose(2, 0, 1)[None], dtype=np.float32)
        return self.sess.run(None, {self.input_name: blob}), r

    @staticmethod
    def _nms(boxes: np.ndarray, scores: np.ndarray, classes: np.ndarray,
             conf: float, iou: float, max_det: int) -> np.ndarray:
        """Class-aware NMS on xyxy boxes; indices sorted by score."""
        keep = np.flatnonzero(scores > conf)
        if keep.size == 0:
            return keep
        xywh = np.column_stack([boxes[keep, :2], boxes[keep, 2:] - boxes[keep, :2]])
        idx = cv2.dnn.NMSBoxesBatched(xywh.tolist(), scores[keep].tolist(),
                                      classes[keep].tolist(), conf, iou)
        idx = keep[np.array(idx, dtype=np.int64).reshape(-1)]
        return idx[np.argsort(-scores[idx])][:max_det]


class _Yolox(_Letterboxed):
    """YOLOX COCO detector (raw head output, decoded here)."""

    def __init__(self, path: Path):
        super().__init__(path)
        grids, strides = [], []
        for s in (8, 16, 32):
            n = self.size // s
            xv, yv = np.meshgrid(np.arange(n), np.arange(n))
            grids.append(np.stack((xv, yv), 2).reshape(-1, 2))
            strides.append(np.full((n * n, 1), s))
        self._grid = np.concatenate(grids).astype(np.float32)
        self._stride = np.concatenate(strides).astype(np.float32)

    def __call__(self, img_rgb: np.ndarray, conf: float = 0.3, iou: float = 0.45,
                 max_det: int = 100) -> list[dict]:
        h, w = img_rgb.shape[:2]
        outs, r = self._run(img_rgb)
        p = outs[0][0]
        xy = (p[:, :2] + self._grid) * self._stride
        wh = np.exp(p[:, 2:4]) * self._stride
        boxes = np.column_stack([xy - wh / 2, xy + wh / 2]) / r
        cls_scores = p[:, 4:5] * p[:, 5:]
        classes = cls_scores.argmax(axis=1)
        scores = cls_scores[np.arange(len(p)), classes]
        return [{
            "label": COCO_CLASSES[int(classes[i])],
            "confidence": float(scores[i]),
            "bbox": _norm_box(boxes[i], w, h),
        } for i in self._nms(boxes, scores, classes, conf, iou, max_det)]


class _Rtmo(_Letterboxed):
    """RTMO one-stage multi-person pose (MMPose end2end ONNX: dets + keypoints)."""

    def __call__(self, img_rgb: np.ndarray, conf: float = 0.5, iou: float = 0.45,
                 max_det: int = 50) -> list[dict]:
        h, w = img_rgb.shape[:2]
        (dets, kpts), r = self._run(img_rgb)
        boxes, scores = dets[0, :, :4] / r, dets[0, :, 4]
        keypoints = kpts[0]
        idx = self._nms(boxes, scores, np.zeros(len(scores), np.int64), conf, iou, max_det)
        return [{
            "confidence": float(scores[i]),
            "bbox": _norm_box(boxes[i], w, h),
            "keypoints": [[float(np.clip(x / r / w, 0, 1)), float(np.clip(y / r / h, 0, 1)),
                           float(c)] for x, y, c in keypoints[i]],
        } for i in idx]


def _norm_box(b: np.ndarray, w: int, h: int) -> list[float]:
    return [float(np.clip(b[0] / w, 0, 1)), float(np.clip(b[1] / h, 0, 1)),
            float(np.clip(b[2] / w, 0, 1)), float(np.clip(b[3] / h, 0, 1))]


# ---------------------------------------------------------------------------
# Model registry
# ---------------------------------------------------------------------------

class LocalModels:
    """Loaded once at startup and shared by all requests."""

    def __init__(self, model_dir: Path = MODEL_DIR):
        self.model_dir = model_dir
        self._detect: _Yolox | None = None
        self._pose: _Rtmo | None = None
        self._yunet = None
        self._yunet_lock = threading.Lock()  # FaceDetectorYN keeps per-call state
        self._emotion: ort.InferenceSession | None = None
        self._depth: ort.InferenceSession | None = None
        self._saliency: ort.InferenceSession | None = None
        self._ocr = None

    def load(self) -> None:
        """Load every model that is present; log the ones that are missing."""
        d = self.model_dir
        self._detect = self._try(lambda: _Yolox(d / "yolox_s.onnx"), "yolox_s.onnx")
        self._pose = self._try(lambda: _Rtmo(d / "rtmo_s.onnx"), "rtmo_s.onnx")
        self._yunet = self._try(
            lambda: cv2.FaceDetectorYN.create(str(d / "face_detection_yunet.onnx"), "",
                                              (320, 320), 0.6, 0.3, 50),
            "face_detection_yunet.onnx")
        self._emotion = self._try(lambda: _session(d / "emotion-ferplus-8.onnx"),
                                  "emotion-ferplus-8.onnx")
        self._depth = self._try(lambda: _session(d / "midas_v21_small_256.onnx"),
                                "midas_v21_small_256.onnx")
        self._saliency = self._try(lambda: _session(d / "unisal_salicon.onnx"),
                                   "unisal_salicon.onnx")
        from core.ocr import Ocr
        self._ocr = self._try(lambda: Ocr(d), "PP-OCRv6 (ppocrv6_det_small.onnx, ppocrv6_rec_small.onnx)")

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
            "saliency": self._saliency is not None,
            "text": self._ocr is not None,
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
            pts = [(float(row[i]), float(row[i + 1])) for i in range(4, 14, 2)]
            pan, tilt, roll = head_pose_5pt(*pts)
            faces.append({
                "face_id": len(faces),
                "face_bbox": face_bbox,
                "confidence": round(float(row[14]), 4),
                "pan_angle": pan,
                "tilt_angle": tilt,
                "roll_angle": roll,
                "gaze_type": gaze_type(pan, tilt),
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

    # ----- Verbal text -----

    def read_text(self, img_rgb: np.ndarray) -> list[dict] | None:
        """Text blocks found by PP-OCRv6 (see core/ocr.py); None when the model is unavailable."""
        if self._ocr is None:
            return None
        return self._ocr(img_rgb)

    # ----- Saliency -----

    def predict_saliency(self, img_rgb: np.ndarray) -> np.ndarray | None:
        """UNISAL fixation-density map in [0, 1], same size as the image.

        Trained on eye-tracking data of natural images (SALICON); returns None
        when the model is unavailable.
        """
        if self._saliency is None:
            return None
        h, w = img_rgb.shape[:2]
        th, tw = unisal_input_size(h, w)
        x = cv2.resize(img_rgb, (tw, th), interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255.0
        x = (x - np.array([0.485, 0.456, 0.406], np.float32)) / np.array([0.229, 0.224, 0.225], np.float32)
        log_density = self._saliency.run(None, {"image": x.transpose(2, 0, 1)[None]})[0][0, 0]
        p = np.exp(log_density - log_density.max()).astype(np.float32)
        p = cv2.resize(p, (w, h), interpolation=cv2.INTER_LINEAR)
        return p / max(float(p.max()), 1e-12)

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


def unisal_input_size(h: int, w: int) -> tuple[int, int]:
    """UNISAL's preferred (height, width): multiples of 32, 7..13 cells per side,
    100..120 cells in all, aspect ratio closest to the image's."""
    ar, best = h / w, None
    for n1 in range(7, 14):
        for n2 in range(7, 14):
            if 100 <= n1 * n2 <= 120:
                r = min(ar, n1 / n2) / max(ar, n1 / n2)
                if best is None or r > best[0]:
                    best = (r, (n1 * 32, n2 * 32))
    return best[1]

