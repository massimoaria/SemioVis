"""Pydantic models for representational analysis."""

from typing import Literal, Optional

from pydantic import BaseModel


class Vector(BaseModel):
    x1: float
    y1: float
    x2: float
    y2: float
    angle: float
    strength: float
    direction: Literal["horizontal", "vertical", "diagonal"]
    # line = diagonal edge; limb = extended arm; gaze = eyeline (head pose)
    source: Literal["line", "limb", "gaze"] = "line"
    from_participant: Optional[int] = None   # index into participants
    to_participant: Optional[int] = None
    drawn: bool = False                      # drawn by the analyst in the editor


class Participant(BaseModel):
    label: str
    confidence: float
    bbox: tuple[float, float, float, float]
    is_human: bool
    is_animal: bool
    # Actor, Goal, Reacter, Phenomenon, Carrier, Possessive Attribute
    roles: list[str] = []
    added: bool = False                      # drawn by the analyst in the editor
    roles_by_analyst: bool = False           # roles set by hand, kept on reclassify


class RepresentationalResult(BaseModel):
    structure_type: Literal["narrative", "conceptual"]
    narrative_subtype: Optional[
        Literal[
            "transactional",
            "non_transactional",
            "bidirectional",
            "reactional",
            "mental",
            "verbal",
            "conversion",
            "event",
        ]
    ] = None
    conceptual_subtype: Optional[
        Literal["classificational", "analytical", "symbolic"]
    ] = None
    vectors: list[Vector]
    participants: list[Participant]
    vector_count: int
    dominant_direction: str
    interpretation: str
    interpretation_engine: str = "rules"  # local_llm, a cloud provider, or rules
    interpretation_language: str = "en"   # language the interpretation is written in
