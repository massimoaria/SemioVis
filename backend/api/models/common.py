"""Validated request field types shared by the analysis routes.

Invalid values are rejected by FastAPI with 422 instead of failing deep in
the analysis with a 500.
"""

from typing import Annotated, Literal

from pydantic import StringConstraints

ImageId = Annotated[
    str,
    StringConstraints(
        pattern=r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"
    ),
]
ApiBackend = Literal["local"]
CodingOrientation = Literal["naturalistic", "sensory", "technological", "abstract"]
# learned = UNISAL (falls back to spectral when the model is missing)
SaliencyMethod = Literal["learned", "spectral", "itti"]
GridSize = Literal["2x2", "3x3"]
ReadingDirection = Literal["ltr", "rtl"]
ImageDescription = Annotated[str, StringConstraints(max_length=2000)]
# Language of texts written for people; codes in results never change.
Language = Literal["en", "it", "fr", "es"]
