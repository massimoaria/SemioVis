<h1>
  <img src="docs/brand/semiovis-orizzontale-colore.svg#gh-light-mode-only" alt="SemioVis" width="240">
  <img src="docs/brand/semiovis-orizzontale-negativo.svg#gh-dark-mode-only" alt="SemioVis" width="240">
</h1>

**Visual social semiotics on your desktop.** SemioVis reads an image with the
visual grammar of Kress & van Leeuwen's *Reading Images*, proposes a coding of
its representational, interactive and compositional meanings, its colour and
its materiality, and lets you confirm or correct every label before exporting
a report or a dataset.

**[Website](https://massimoaria.github.io/semiovis-site/)** · **[Download](../../releases/latest)** · **[Manual](docs/manual/01-introduction.md)**

> Kress, G., & van Leeuwen, T. (2021). *Reading Images: The Grammar of Visual Design* (3rd ed.). Routledge.
> The 2nd edition (2006) is also supported: choose it in Settings.

- **Offline**: all analysis runs on your computer. No account, no internet,
  no API key needed.
- **Analyst in the loop**: every automatic label can be confirmed or changed;
  participants, vectors and eyelines can be drawn on the image; reports show
  which labels you set.
- **Corpus work**: add whole folders, analyse in batch, compare images, export
  CSV/JSON for R or Python, save projects to share with a second coder.
- **Reliability**: agreement between SemioVis and an analyst, or between
  analysts, with Krippendorff's α and Cohen's κ per field.
- **Transparent rules**: each label follows a stated rule with page references
  for both editions ([docs/theory.md](docs/theory.md)).
- **Four languages**: interface, interpretations, reports and manual in
  English, Italian, French and Spanish. The book's terms stay in English, as
  researchers cite them; exported data use the same codes in every language.

## Download

From the [Releases](../../releases) page:

| Platform | File |
|---|---|
| macOS, Apple Silicon (macOS 14+) | `SemioVis_<version>_aarch64.dmg` |
| Windows x64 | `SemioVis_<version>_x64-setup.exe` |

The app is not code-signed yet, so the first launch needs one extra step.

**macOS.** Drag SemioVis to Applications, then double-click **Install
SemioVis.command** in the DMG. Or open Terminal and run:

```bash
xattr -cr /Applications/SemioVis.app
```

This removes the quarantine flag that macOS puts on downloaded apps; then open
SemioVis as usual.

**Windows.** If SmartScreen warns, choose **More info → Run anyway**.

How to use it: the **[SemioVis manual](docs/manual/01-introduction.md)** ([Italiano](docs/manual/it/01-introduction.md), [Français](docs/manual/fr/01-introduction.md), [Español](docs/manual/es/01-introduction.md)), also in the app (Guide view, **?** buttons, F1) and as a PDF in each language on every release.

## What it analyses

| Metafunction | Labels | Chapter |
|---|---|---|
| Representational | Narrative (transactional, non-transactional, bidirectional, reactional, event) or conceptual (classificational, analytical, symbolic) structure; vectors; participant roles | Ch. 2–3 |
| Interactive | Demand / offer; social distance from body framing; vertical and horizontal angle; modality (validity) profile on 8 markers under four coding orientations | Ch. 4–5 |
| Compositional | Centred (centre–margin, triptych, circular in the 2nd ed.) or polarized (Given–New, Ideal–Real); salience; framing; reading path; right-to-left reading | Ch. 6 |
| Colour | Value, saturation, purity, modulation, differentiation, hue (and luminosity, 3rd ed.) for the image and each palette colour | Ch. 7 |
| Materiality | Suggested production technology (hand, recording, synthesizing); surface recorded by the analyst | Ch. 7 |
| Verbal text | Text read by OCR; Ideal–Real, Given–New, framing and salience of text against picture; image–text relation coded by the analyst (Martinec & Salway; Barthes' anchorage/relay), with an optional model suggestion | Ch. 6 |

Mental, speech/verbal and conversion processes are set by the analyst. Ch. 8
(*The third dimension*) is not covered.

## Exports

- Reports in **PDF**, **Word** and **HTML**, with the image and its overlays,
  reference diagrams drawn by SemioVis, interpretation and the analyst's
  review.
- **CSV** per image, per participant and per zone; **JSON** of the corpus;
  **PNG** of the image with the visible overlays.
- **Project files** (`.semiovis.json`): images, results and review in one file.

## Interpretation text

Each analysis comes with a short academic text, written by the first
available of: a local language model (Qwen3.5 4B or 2B, Apache-2.0, optional
download inside the app); a cloud model with your own key (Claude, OpenAI,
Gemini, Mistral); built-in rules (always available). Keys are kept in the
system credential store.

## Models

All bundled weights are Apache-2.0 or MIT (details and sources in
[backend/models/README.md](backend/models/README.md)):

| Model | Purpose | Licence |
|---|---|---|
| YOLOX-s | Participants (80 COCO classes) | Apache-2.0 |
| RTMO-s | Bodies and keypoints (social distance, angles, arm vectors) | Apache-2.0 |
| YuNet | Faces and landmarks (gaze, head pose) | MIT |
| FER+ | Facial expression | MIT |
| MiDaS v2.1 small | Depth | MIT |
| PP-OCRv6 small | Verbal text (detection and recognition) | Apache-2.0 |
| UNISAL *(optional)* | Learned saliency | Apache-2.0 |

## Accuracy

On an annotated set of 24 public-domain images, 81% of automatic labels
(58 of 72 fields) match an acceptable value (`tests/annotated_eval.py`). The
set has a single coder. Treat automatic labels as a first coding.

## Development

Requirements: Python 3.12, Node.js 20, Rust (stable), [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/massimoaria/SemioVis.git
cd SemioVis

# Backend
uv venv --python 3.12 .venv312
uv pip install --python .venv312/bin/python -r backend/requirements.txt pytest
.venv312/bin/python backend/models/download_models.py   # ~180 MB, SHA-256 checked
cd backend && ../.venv312/bin/python -m uvicorn main:app --port 8000 &

# Frontend (http://localhost:5173)
cd ../frontend && npm install && npx vite
```

Tests:

```bash
cd backend && ../.venv312/bin/python -m pytest ../tests -q
cd ../frontend && npx tsc --noEmit && npx vitest run
.venv312/bin/python tests/annotated_eval.py
```

Desktop build: `desktop/build-scripts/build.sh` (macOS) mirrors the CI
workflow `.github/workflows/build-desktop.yml`, which builds macOS arm64 and
Windows x64 on every `v*` tag and attaches them to a draft release.

### Architecture

```
desktop/src-tauri   Tauri v2 shell (Rust): starts the backend with a per-launch token
backend/            FastAPI (Python 3.12), frozen with PyInstaller
  core/vision.py      image measures (saliency, lines, colour, zones)
  core/heuristics/    the book's rules, as pure functions with tests
  core/local_models.py  ONNX models via onnxruntime
  core/interpretation.py  local LLM -> cloud keys -> rules
  core/report_*.py    PDF / DOCX / HTML reports and figures
frontend/           React 18 + TypeScript + Vite + Tailwind + zustand + Konva
docs/               user guide and theory map
tests/              pytest, annotated evaluation set
```

The API listens on 127.0.0.1 only. Interactive API docs at
`http://localhost:8000/docs` in development.

## Citation

If you use SemioVis in research, please cite *Reading Images* for the
framework, and this repository for the software.

## License

[MIT](LICENSE). Model weights keep their own licences (Apache-2.0 / MIT).
