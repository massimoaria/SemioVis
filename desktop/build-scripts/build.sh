#!/bin/bash
# Local release build (macOS / Linux shells; on Windows run the same steps
# from .github/workflows/build-desktop.yml). Mirrors CI step for step.
#   desktop/build-scripts/build.sh            -> .app/.dmg (or .exe)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

PY="$ROOT/.venv312/bin/python"
if [ ! -x "$PY" ]; then
  uv venv --python 3.12 .venv312
  uv pip install --python "$PY" -r backend/requirements.txt pyinstaller pytest
fi

"$PY" backend/models/download_models.py
"$PY" -m pytest tests -q
"$PY" desktop/build-scripts/fetch_llama.py
"$PY" desktop/build-scripts/bundle_backend.py
"$PY" desktop/build-scripts/smoke_test.py

(cd frontend && npm ci && npm run build)
# Keep the multi-GB Cargo target dir out of synced folders such as Dropbox.
export CARGO_TARGET_DIR="${CARGO_TARGET_DIR:-$HOME/.cache/semiovis-target}"
(cd desktop/src-tauri && cargo tauri build)
echo "Bundles in $CARGO_TARGET_DIR/release/bundle"
