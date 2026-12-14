"""Write the summary sheet of the annotated validation set.

Run:  python tests/validation_sheet.py [--pdf OUT.pdf]

For each image of tests/fixtures/annotated: source, author, licence, the
reference labels (with who coded them) and what SemioVis predicts now.
Writes docs/validation-set.md (rendered on GitHub); with --pdf also a PDF
(pandoc + LuaLaTeX), with the pictures inline.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import cv2

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))
sys.path.insert(0, str(ROOT / "tests"))

from annotated_eval import FIXTURES, predict, score  # noqa: E402

OUT = ROOT / "docs" / "validation-set.md"

FIELD = {
    "structure_type": "Structure", "narrative_subtype": "Narrative process",
    "conceptual_subtype": "Conceptual process", "gaze": "Gaze (image act)",
    "shot": "Size of frame", "social_distance": "Social distance",
    "vertical_angle": "Vertical angle", "horizontal_angle": "Horizontal angle",
    "composition_type": "Composition", "polarization_axes_has": "Polarization axis",
    "has_triptych": "Triptych", "triptych_orientation": "Triptych orientation",
    "text_framing": "Text: framing", "text_ideal_real": "Text: Ideal–Real",
    "text_salience": "Text: salience",
}


def show(v) -> str:
    if isinstance(v, bool):
        return "yes" if v else "no"
    if isinstance(v, (list, tuple)):
        return ", ".join(show(x) for x in v) if v else "none"
    return "—" if v is None else str(v).replace("_", " ")


def title(meta: dict) -> str:
    """The Commons file name, readable: 'File:Man-fishing.JPG' -> 'Man-fishing'."""
    from urllib.parse import unquote
    name = unquote(meta["source"].rsplit("File:", 1)[-1]).rsplit(".", 1)[0]
    return name.replace("_", " ")


def collect() -> tuple[dict, list[dict]]:
    import logging
    logging.disable(logging.INFO)
    from core.local_models import LocalModels
    models = LocalModels()
    models.load()
    data = json.loads((FIXTURES / "annotations.json").read_text())
    rows = []
    for name, meta in data["images"].items():
        img = cv2.cvtColor(cv2.imread(str(FIXTURES / name)), cv2.COLOR_BGR2RGB)
        pred = predict(img, models)
        ok = score(meta["expected"], pred)
        rows.append({"name": name, "meta": meta, "pred": pred, "ok": ok})
    rows.sort(key=lambda r: r["name"])
    return data, rows


def render(data: dict, rows: list[dict], img_prefix: str, pdf: bool) -> str:
    total = sum(len(r["ok"]) for r in rows)
    hit = sum(sum(r["ok"].values()) for r in rows)
    per: dict[str, list[bool]] = {}
    for r in rows:
        for f, v in r["ok"].items():
            per.setdefault(f, []).append(v)
    licences: dict[str, int] = {}
    for r in rows:
        licences[r["meta"]["license"]] = licences.get(r["meta"]["license"], 0) + 1

    L = ["# SemioVis: the annotated validation set", ""]
    L += [
        f"{len(rows)} images used to measure how often SemioVis's automatic labels match a reference coding "
        "(`tests/annotated_eval.py`). All come from Wikimedia Commons and are in the public domain or CC0 "
        f"({', '.join(f'{k}: {v}' for k, v in sorted(licences.items()))}).",
        "",
        "**Who coded the reference labels.** A single coder, Claude (Anthropic's AI model), working from Kress & "
        "van Leeuwen's definitions, as recorded in `annotations.json`. A field lists every value judged acceptable, and a field "
        "left out means the case was judged ambiguous and is not scored. No human coder has checked these labels yet: "
        "a second, independent coding is needed before the figures below can be cited.",
        "",
        f"**Current agreement:** {hit} of {total} scored fields ({hit / total:.0%}), "
        "with the default settings (3rd edition, spectral-residual saliency).",
        "",
        "| Field | Matches |",
        "|---|---|",
    ]
    for f in sorted(per, key=lambda k: list(FIELD).index(k) if k in FIELD else 99):
        v = per[f]
        L.append(f"| {FIELD.get(f, f)} | {sum(v)} / {len(v)} |")
    L += ["", "Legend: ✓ the app's label is among the acceptable ones; ✗ it is not.", ""]

    for i, r in enumerate(rows, 1):
        m = r["meta"]
        L += [f"## {i}. {title(r['meta'])}", ""]
        if pdf:
            L += [f"![]({img_prefix}{r['name']}){{height=5.2cm}}", ""]
        else:
            L += [f'<img src="{img_prefix}{r["name"]}" alt="{title(r["meta"])}" height="220">', ""]
        L += [
            f"- **File:** `{r['name']}`",
            f"- **Author:** {m['author']}",
            f"- **Licence:** {m['license']}",
            f"- **Source:** <{m['source']}>",
            "- **Reference coding:** Claude (single coder), not yet reviewed by a human coder",
            "",
            "| Field | Reference (acceptable values) | SemioVis | |",
            "|---|---|---|---|",
        ]
        for f, okv in r["meta"]["expected"].items():
            L.append(f"| {FIELD.get(f, f)} | {show(okv)} | {show(r['pred'].get(f))} | {'✓' if r['ok'][f] else '✗'} |")
        L.append("")
    L += ["---", "", "Generated by `tests/validation_sheet.py` from `tests/fixtures/annotated/annotations.json`."]
    return "\n".join(L) + "\n"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf", type=Path)
    args = ap.parse_args()
    data, rows = collect()
    OUT.write_text(render(data, rows, "../tests/fixtures/annotated/", pdf=False), encoding="utf-8")
    print("wrote", OUT.relative_to(ROOT))
    if args.pdf:
        md = render(data, rows, str(FIXTURES) + "/", pdf=True)
        with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8") as fh:
            fh.write(md)
        subprocess.run([
            "pandoc", fh.name, "-o", str(args.pdf), "--pdf-engine=lualatex",
            "-V", "geometry:margin=2cm", "-V", "mainfont=Helvetica Neue", "-V", "mainfontfallback=Arial Unicode MS:mode=harf", "-V", "fontsize=10pt",
            "-V", "colorlinks=true", "-V", "lang=en-GB",
        ], check=True)
        print("wrote", args.pdf)


if __name__ == "__main__":
    main()
