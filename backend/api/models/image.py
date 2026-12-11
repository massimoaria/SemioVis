"""Pydantic models for image upload."""

from pydantic import BaseModel


class ImageUploadResponse(BaseModel):
    image_id: str
    filename: str
    width: int
    height: int
    format: str
    thumbnail_base64: str
