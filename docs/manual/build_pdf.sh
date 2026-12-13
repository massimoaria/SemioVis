#!/usr/bin/env bash
# Builds the PDF of the user manual from the same Markdown the app shows.
# Needs pandoc and LuaLaTeX (TeX Live).
#   ./build_pdf.sh          English -> build/SemioVis_Manual_<version>.pdf
#   ./build_pdf.sh it|fr|es translation in docs/manual/<lang>/ -> build/SemioVis_Manual_<version>_<lang>.pdf
# Pictures come from <lang>/img/ when there, else from img/ (English).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
lang="${1:-en}"
version="$(sed -n 's/^  "version": "\(.*\)",$/\1/p' "$root/frontend/package.json" | head -1)"
mkdir -p "$here/build"
case "$lang" in
  en) src="$here"; out="$here/build/SemioVis_Manual_${version}.pdf"; title="SemioVis user manual"; ver="Version"; loc="C"; babel="en-GB" ;;
  it) src="$here/it"; out="$here/build/SemioVis_Manual_${version}_it.pdf"; title="SemioVis: manuale d’uso"; ver="Versione"; loc="it_IT.UTF-8"; babel="it" ;;
  fr) src="$here/fr"; out="$here/build/SemioVis_Manual_${version}_fr.pdf"; title="SemioVis : manuel d’utilisation"; ver="Version"; loc="fr_FR.UTF-8"; babel="fr" ;;
  es) src="$here/es"; out="$here/build/SemioVis_Manual_${version}_es.pdf"; title="SemioVis: manual de uso"; ver="Versión"; loc="es_ES.UTF-8"; babel="es" ;;
  *) echo "unknown language: $lang" >&2; exit 1 ;;
esac
[ -d "$src" ] || { echo "no manual in $src" >&2; exit 1; }
(cd "$root/frontend" && npm run -s manual:glossary)
# The logo on the title page (LaTeX needs an absolute path; the path has spaces).
head="$here/build/titlehead.tex"
printf '\\titlehead{\\centering\\includegraphics[width=9cm,height=4cm,keepaspectratio]{"%s"}}\n' \
  "$root/docs/brand/semiovis-orizzontale-colore.pdf" > "$head"
# Title and running head in the manual's language.
meta="$here/build/pdf-$lang.yaml"
sed -e "s|^title: .*|title: \"$title\"|" -e "s|\\\\ihead{\\\\small SemioVis user manual}|\\\\ihead{\\\\small $title}|" "$here/pdf.yaml" > "$meta"
month="$(LC_ALL=$loc date +%B\ %Y 2>/dev/null || LC_ALL=C date +%B\ %Y)"
pandoc "$src"/[0-9][0-9]-*.md --lua-filter "$here/breakable-code.lua" \
  --from markdown \
  --metadata-file "$meta" \
  --metadata lang="$babel" \
  --metadata date="${ver} ${version} · ${month}" \
  --include-in-header "$head" \
  --resource-path "$src:$here" \
  --top-level-division=chapter \
  --number-sections \
  --pdf-engine=lualatex \
  -o "$out"
echo "$out"
