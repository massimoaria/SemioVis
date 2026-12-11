"""Image loading, resizing, and normalisation utilities."""

import base64
import re
import time
from pathlib import Path

import cv2
import numpy as np

from config import settings

UPLOAD_DIR = settings.upload_dir

# Image IDs are server-generated UUID4 hex strings with dashes.
_IMAGE_ID_RE = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")


class InvalidImageId(ValueError):
    """Raised when an image_id is not a well-formed server-issued UUID."""


def validate_image_id(image_id: str) -> str:
    """Return image_id unchanged if it is a well-formed UUID, else raise.

    Prevents glob wildcards and path segments from reaching the filesystem.
    """
    if not isinstance(image_id, str) or not _IMAGE_ID_RE.fullmatch(image_id):
        raise InvalidImageId(f"Invalid image_id: {image_id!r}")
    return image_id


# Longest side used for analysis. Every result is in normalised coordinates,
# so working on a bounded copy changes no output scale while keeping memory
# and run time predictable for very large photographs.
ANALYSIS_MAX_DIM = 1600


def load_image(image_id: str, max_dim: int = ANALYSIS_MAX_DIM) -> np.ndarray:
    """Load an uploaded image by ID as an RGB array, downscaled to max_dim."""
    path = get_image_path(image_id)
    img = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError(f"Failed to read image: {image_id}")
    return resize_if_needed(cv2.cvtColor(img, cv2.COLOR_BGR2RGB), max_dim)


def to_grayscale(img_rgb: np.ndarray) -> np.ndarray:
    """Convert RGB image to grayscale."""
    return cv2.cvtColor(img_rgb, cv2.COLOR_RGB2GRAY)


def resize_if_needed(img: np.ndarray, max_dim: int = 2000) -> np.ndarray:
    """Downsample if any dimension exceeds max_dim."""
    h, w = img.shape[:2]
    if max(h, w) <= max_dim:
        return img
    scale = max_dim / max(h, w)
    new_w, new_h = int(w * scale), int(h * scale)
    return cv2.resize(img, (new_w, new_h), interpolation=cv2.INTER_AREA)


def image_to_base64(img_rgb: np.ndarray, quality: int = 85) -> str:
    """Encode RGB numpy array as JPEG base64 string."""
    img_bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
    _, buf = cv2.imencode(".jpg", img_bgr, [cv2.IMWRITE_JPEG_QUALITY, quality])
    return base64.b64encode(buf.tobytes()).decode()


def get_image_path(image_id: str) -> Path:
    """Resolve the file path for an uploaded image."""
    validate_image_id(image_id)
    matches = list(UPLOAD_DIR.glob(f"{image_id}.*"))
    if not matches:
        raise FileNotFoundError(f"Image not found: {image_id}")
    return matches[0]


def purge_old_files(directory: Path, max_age_hours: float) -> int:
    """Delete regular files in directory older than max_age_hours. Returns count."""
    if not directory.is_dir():
        return 0
    cutoff = time.time() - max_age_hours * 3600
    removed = 0
    for f in directory.iterdir():
        try:
            if f.is_file() and f.stat().st_mtime < cutoff:
                f.unlink()
                removed += 1
        except OSError:
            pass
    return removed
