#!/usr/bin/env bash
# Builds the PDF of the user manual from the same Markdown the app shows.
# Needs pandoc and LuaLaTeX (TeX Live). Output: docs/manual/build/SemioVis_Manual_<version>.pdf
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
version="$(sed -n 's/^  "version": "\(.*\)",$/\1/p' "$root/frontend/package.json" | head -1)"
mkdir -p "$here/build"
out="$here/build/SemioVis_Manual_${version}.pdf"
(cd "$root/frontend" && npm run -s manual:glossary)
pandoc "$here"/[0-9][0-9]-*.md --lua-filter "$here/breakable-code.lua" \
  --from markdown \
  --metadata-file "$here/pdf.yaml" \
  --metadata date="Version ${version} · $(date +%B\ %Y)" \
  --resource-path "$here" \
  --top-level-division=chapter \
  --number-sections \
  --pdf-engine=lualatex \
  -o "$out"
echo "$out"
