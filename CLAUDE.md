# CLAUDE.md — SemioVis 2

Desktop app (macOS arm64, Windows x64) implementing Kress & van Leeuwen,
*Reading Images* (2nd ed. 2006 and 3rd ed. 2021): representational,
interactive and compositional analysis, colour and materiality, with the
analyst confirming or correcting every label. UI language: English. The
user (project owner) writes in Italian: reply in Italian.

The v1 specification (C++/pybind11 core, SaaS, Docker, Celery, YOLOv8,
MediaPipe) was dropped in the v2 redesign; it is in git history only. Do not
reintroduce any of it.

## Ground rules

- **Commits and pushes in the owner's name only.** No `Co-Authored-By`
  trailer, no "Generated with" line, no credit to Claude in commits or PRs.
- Work on branch `v2` (or a feature branch); never commit to `main` directly.
- Never commit: the book PDFs in the repo root (copyrighted; read them locally
  only to verify page numbers, quote short phrases at most), model weights
  (`*.onnx`, `*.pt`, `*.gguf`), secrets, `.env`.
- Every bundled model must be Apache-2.0 or MIT (the app is MIT). No AGPL/GPL
  weights or code.
- Reference diagrams in reports are SemioVis's own drawings, never
  reproductions of the book's figures.
- Every rule taken from the book cites its pages, for both editions where
  known. Thresholds the book does not give are marked as implementation
  choices (in code comments and in `docs/theory.md`).
- Tests must not use real API keys from the shell or write to the real
  system keychain: run with
  `env -u GEMINI_API_KEY -u ANTHROPIC_API_KEY -u OPENAI_API_KEY -u MISTRAL_API_KEY`.
- No new dependencies without a clear reason.
- Releases and anything public (publishing a release, hosting files): ask
  the owner first.

## Architecture

```
desktop/src-tauri/        Tauri v2 shell (Rust)
  src/main.rs, sidecar.rs   start backend from resource_dir with a random
                            per-launch token, PARENT_PID, data/log dirs; read
                            the announced port; kill it on exit
  src/secrets.rs            secret_get / secret_set (OS credential store)
backend/                  FastAPI, Python 3.12, frozen by PyInstaller (onedir)
  main.py                   app, lifespan loads models; binds 127.0.0.1
  config.py                 pydantic-settings (edition, defaults, token, dirs)
  api/routes/               upload, representational (+ /reclassify),
                            interactive, compositional, interpret, report, llm
  api/models/               Pydantic response models
  core/vision.py            numpy/OpenCV measures: saliency, Hough lines,
                            framing lines, zones, modality cues, palette,
                            reading-path peaks
  core/heuristics/          the book's rules as pure functions:
                            representational, interactive, compositional,
                            colour, materiality
  core/local_models.py      onnxruntime: YOLOX-s, RTMO-s, YuNet, FER+, MiDaS,
                            UNISAL (optional)
  core/interpretation.py    engine cascade: local llama-server -> cloud keys
                            (anthropic, openai, gemini, mistral) -> rules
  core/local_interpretation.py  rule-based text
  core/llm_runtime.py       bundled llama-server + Qwen3.5 GGUF download
  core/edition.py           current edition, term localisation, references
  core/report_generator.py  PDF (reportlab), DOCX (python-docx), HTML (Jinja2)
  core/report_figures.py    overlays and reference diagrams (Pillow)
  models/                   download_models.py (SHA-256), export_unisal.py
frontend/                 React 18 + TS + Vite + Tailwind + zustand + Konva
  src/store/analysisStore.ts  images, runs per metafunction, review state
  src/lib/runner.ts          upload, analyse, cancel, revise, pushSettings
  src/lib/review.ts          overrides per field (rep.*, int.*, comp.*, mat.*)
  src/lib/glossary.ts        definitions and page numbers per edition
  src/lib/corpus.ts          CSV/JSON exports
  src/lib/project.ts         .semiovis.json save/open (projectFile.ts: format)
  src/components/            shell, workspace (stage, layers, filmstrip),
                            inspector (one per tab), views (corpus, report,
                            models, guide, settings)
docs/                     brand/ (logo files from the owner's Logo-Kit,
                            which stays local and untracked), manual/ (user manual: one .md per chapter, rendered
                            in the app and built to PDF by build_pdf.sh;
                            19-glossary.md is generated: npm run
                            manual:glossary), theory.md (label -> rule -> pages)
tests/                    backend pytest, annotated_eval.py + fixtures/annotated
.github/workflows/build-desktop.yml  tests, macOS arm64 + Windows x64 builds,
                            draft release on v* tags (manual dispatch too)
```

### Key conventions

- Coordinates in results are normalised to [0, 1].
- A vector is a *process* vector when `source != 'line'` or it has
  `from_participant` / `to_participant`; only process vectors classify.
- The analyst's review is stored per field as overrides (`rep.*`, `int.*`,
  `comp.*`, `mat.*`); `effective()` applies representational edits, then
  overrides. Changing a label rewrites the interpretation via
  `POST /api/interpret`, except textless fields (`mat.*`).
- The edition (`settings.edition`, default `3rd`) is part of every
  `settingsKey`: changing it marks results stale. 3rd-edition terms:
  validity (modality), oppositional (polarized), speech (verbal); circular
  is not a composition type in the 3rd edition. The event process (a Goal
  without an Actor) is in both editions (2nd ed. p. 64, 3rd ed. p. 60).
- Colour and materiality are computed in the compositional route;
  `metaOf(tab)` maps those tabs to `compositional`.
- The desktop UI sends `X-SemioVis-Token` on every request.
- Images are bounded to 1600 px once, at load.
- Project files never contain API keys.

## Commands

```bash
# Backend (dev)
cd backend && env -u GEMINI_API_KEY -u ANTHROPIC_API_KEY -u OPENAI_API_KEY -u MISTRAL_API_KEY \
  ../.venv312/bin/python -m uvicorn main:app --port 8000
# Frontend (dev)
cd frontend && npx vite --port 5173

# Checks (all must pass before a commit)
cd backend && env -u GEMINI_API_KEY -u ANTHROPIC_API_KEY -u OPENAI_API_KEY -u MISTRAL_API_KEY \
  ../.venv312/bin/python -m pytest ../tests -q
.venv312/bin/python tests/annotated_eval.py        # regression floor 75%
uvx ruff check backend tests --select F
cd frontend && npx tsc --noEmit && npx vitest run && npm run build

# Desktop build (local, macOS) / CI
desktop/build-scripts/build.sh
gh workflow run build-desktop.yml --ref v2
```

When a component is optional (e.g. UNISAL), run the tests both with and
without its file.

## Workflow

- Plan in `tasks/todo.md` (phases F0–F6 and their results); lessons from
  corrections in `tasks/lessons.md`.
- Verify in the browser (dev servers) for UI changes; stop only the processes
  you started.
- After each phase, update the Obsidian notes in
  `~/Dropbox/obsidian/03_Software/SemioVis/` (status + changelog, Italian).

## Theory reference

`docs/theory.md` is the authoritative map from each label to its rule and
pages. Chapters: 2 narrative, 3 conceptual, 4 interaction, 5 modality/validity,
6 composition, 7 materiality and meaning (colour features, production
technologies, surfaces; there is no "grammar of colour" chapter), 8 the third
dimension (not implemented).
