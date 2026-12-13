"""Rule-based interpretation in Italian, French and Spanish.

Same decisions as the English templates in core/local_interpretation.py,
sentence by sentence; the wording is in the `interp.*` messages of each
language's catalog (core/i18n/it.py, fr.py, es.py), written as sentences of
that language rather than word-for-word translations. Book terms come from
term() in English, as researchers cite them, in the edition's wording (3rd ed.:
validity, oppositional); the templates are worded so that an English term fits
the sentence (no article or agreement that presumes a translated term).
"""

from core.edition import YEAR, current as current_edition
from core.i18n import num, object_name, pct, term, tr, trn


def generate(analysis_type: str, data: dict, lang: str) -> str:
    ed = current_edition()
    match analysis_type:
        case "representational":
            return _representational(data, lang, ed)
        case "interactive":
            return _interactive(data, lang, ed)
        case "compositional":
            return _compositional(data, lang, ed)
        case "full":
            return "\n\n".join([
                _representational(data.get("representational", {}), lang, ed),
                _interactive(data.get("interactive", {}), lang, ed),
                _compositional(data.get("compositional", {}), lang, ed),
            ])
        case _:
            return ""


def _cite(ed: str) -> str:
    return f"Kress & van Leeuwen, {YEAR[ed]}"


def _representational(data: dict, lang: str, ed: str) -> str:
    parts = []
    st = data.get("structure_type", "narrative")
    participants = data.get("participants", [])
    n_participants = len(participants)
    n_vectors = data.get("vector_count", 0)
    subtype = data.get("narrative_subtype") or data.get("conceptual_subtype")
    cite = _cite(ed)

    if st == "narrative":
        parts.append(tr("interp.rep.narrative", lang,
                        participants=trn("interp.n_participants_identified", n_participants, lang),
                        vectors=trn("interp.n_action_vectors", n_vectors, lang)))
        if subtype in ("transactional", "reactional", "non_transactional", "bidirectional", "event"):
            parts.append(tr(f"interp.rep.{subtype}", lang, cite=cite))
    else:
        parts.append(tr("interp.rep.conceptual", lang,
                        subtype=term(subtype, lang, ed) if subtype else tr("interp.unknown", lang),
                        participants=trn("interp.n_participants", n_participants, lang)))

    joiner = tr("interp.and", lang)
    cast = [tr("interp.rep.cast", lang, label=object_name(p["label"], lang),
               roles=joiner.join(term(r, lang, ed) for r in p["roles"]))
            for p in participants if p.get("roles")]
    if cast:
        sep = "\u00a0; " if lang == "fr" else "; "
        parts.append(tr("interp.rep.roles", lang, cast=sep.join(cast)))

    direction = data.get("dominant_direction", "")
    if direction == "none":
        parts.append(tr("interp.rep.direction_none", lang))
    elif direction:
        parts.append(tr("interp.rep.direction", lang, direction=tr(f"dir.{direction}", lang)))

    return " ".join(parts)


def _interactive(data: dict, lang: str, ed: str) -> str:
    parts = []
    faces = data.get("faces", [])
    demands = sum(1 for f in faces if f.get("gaze_type") == "demand")
    offers = len(faces) - demands
    cite = _cite(ed)

    if faces:
        parts.append(tr("interp.int.faces", lang, faces=trn("interp.n_faces", len(faces), lang),
                        demands=num(demands, 0, lang), offers=num(offers, 0, lang)))
        parts.append(tr("interp.int.demand" if demands > offers else "interp.int.offer", lang, cite=cite))
    else:
        parts.append(tr("interp.int.no_faces", lang))

    va = data.get("vertical_angle", "eye_level")
    ha = data.get("horizontal_angle", "frontal")
    parts.append(tr(f"interp.int.va.{va}", lang) if va in ("high", "eye_level", "low")
                 else tr("interp.int.va.other", lang, va=str(va).replace("_", " ")))
    parts.append(tr(f"interp.int.ha.{ha}", lang) if ha in ("frontal", "oblique")
                 else tr("interp.int.ha.other", lang, ha=str(ha).replace("_", " ")))

    ms = data.get("modality_score", 0)
    co = data.get("coding_orientation", "naturalistic")
    parts.append(tr("interp.int.modality", lang, modality=term("modality", lang, ed),
                    score=num(float(ms), 2, lang), orientation=term(co, lang, ed), cite=cite))
    return " ".join(parts)


def _compositional(data: dict, lang: str, ed: str) -> str:
    parts = []
    comp_type = data.get("composition_type", "polarized")
    cite = _cite(ed)
    parts.append(tr("interp.comp.type", lang, type=term(comp_type, lang, ed)))

    if comp_type == "centred":
        sub = data.get("centred_subtype") or "centre_margin"
        parts.append(tr("interp.comp.centred", lang, sub=term(sub or "centre_margin", lang, ed), cite=cite))
    else:
        axes = data.get("polarization_axes", []) or []
        if "given_new" in axes:
            parts.append(tr("interp.comp.given_new", lang, axis=term("given_new", lang, ed), cite=cite))
        if "ideal_real" in axes:
            parts.append(tr("interp.comp.ideal_real", lang, axis=term("ideal_real", lang, ed), cite=cite))

    disc = (data.get("framing") or {}).get("disconnection_score", 0)
    level = "strong" if disc > 0.6 else "moderate" if disc > 0.3 else "weak"
    parts.append(tr("interp.comp.framing", lang, score=num(float(disc), 2, lang),
                    desc=tr(f"interp.comp.framing.{level}", lang)))

    rp = data.get("reading_path", {})
    if rp:
        shape = rp.get("path_shape", "irregular")
        known = ("linear_lr", "linear_rl", "linear_tb", "z_pattern", "circular", "spiral", "irregular")
        parts.append(tr(f"interp.comp.path.{shape}", lang) if shape in known
                     else tr("interp.comp.path.other", lang, shape=term(shape, lang, ed)))

    parts.extend(_verbal(data.get("verbal_text"), lang))
    return " ".join(parts)


def _verbal(v: dict | None, lang: str) -> list[str]:
    """Verbal text as an element of the composition (Ch. 6); nothing when there is none."""
    if not v:
        return []
    out = [tr("interp.v.share", lang, pct=pct(v["text_share"], 0, lang))]
    for key in ("ideal_real", "given_new"):
        value = v.get(key)
        if value and value != "none":
            out.append(tr(f"interp.v.{value}", lang))
    if v.get("framing"):
        out.append(tr(f"interp.v.{v['framing']}", lang))
    if v.get("most_salient") == "text":
        out.append(tr("interp.v.text_salient", lang))
    return out
