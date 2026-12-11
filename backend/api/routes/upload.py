"""POST /api/upload — Image upload endpoint."""

import base64
import uuid
from io import BytesIO

from fastapi import APIRouter, File, HTTPException, UploadFile
from PIL import Image

from api.models.image import ImageUploadResponse
from core.image_utils import UPLOAD_DIR

router = APIRouter()

# Format detected by Pillow from the file's bytes -> extension used on disk.
ALLOWED_FORMATS = {"JPEG": ".jpg", "PNG": ".png", "WEBP": ".webp", "TIFF": ".tif", "BMP": ".bmp"}
MAX_SIZE = 50 * 1024 * 1024  # 50 MB
MAX_PIXELS = 100_000_000     # guards against decompression bombs


@router.post("/upload", response_model=ImageUploadResponse)
async def upload_image(file: UploadFile = File(...)):
    """Upload an image for analysis.

    The format is detected from the file content, never from the client's
    declared content type or file extension.
    """
    data = await file.read(MAX_SIZE + 1)
    if len(data) > MAX_SIZE:
        raise HTTPException(413, "File too large (max 50 MB)")

    try:
        with Image.open(BytesIO(data)) as probe:
            probe.verify()
        img = Image.open(BytesIO(data))
        img.load()
    except Exception:  # any decoder failure means "not a readable image"
        # (third-party plugins patch Image.open and may raise other types)
        raise HTTPException(415, "The file is not a readable image")

    fmt = img.format or ""
    if fmt not in ALLOWED_FORMATS:
        raise HTTPException(415, f"Unsupported image format: {fmt or 'unknown'}")
    width, height = img.size
    if width * height > MAX_PIXELS:
        raise HTTPException(413, "Image too large (max 100 megapixels)")

    image_id = str(uuid.uuid4())
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    (UPLOAD_DIR / f"{image_id}{ALLOWED_FORMATS[fmt]}").write_bytes(data)

    thumb = img.convert("RGB")
    thumb.thumbnail((256, 256))
    buf = BytesIO()
    thumb.save(buf, format="JPEG")

    return ImageUploadResponse(
        image_id=image_id,
        filename=file.filename or "image",
        width=width,
        height=height,
        format=fmt,
        thumbnail_base64=base64.b64encode(buf.getvalue()).decode(),
    )
