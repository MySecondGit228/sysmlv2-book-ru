#!/usr/bin/env bash
# Build the standalone sysml-rs diagram embed and bake the declared book views.
#
# Requires a sibling sysml-rs checkout. The generated src/viewer/ directory is
# committed so readers and the Pages build do not need Rust or Node tooling.
#
# Usage:
#   ./tools/build-viewer.sh
#   SYSML_BIN=/path/to/sysml ./tools/build-viewer.sh
set -euo pipefail

BOOK_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SYSML_DIR="${SYSML_DIR:-$BOOK_DIR/../sysml-rs}"
APP_DIR="$SYSML_DIR/editors/simulation-app"
VIEWER_OUT="$BOOK_DIR/src/viewer"
MAP="$BOOK_DIR/tools/embed-views.map"
WORKSPACE="$BOOK_DIR/examples/coffee-machine"

for path in "$APP_DIR/vite.embed.config.ts" "$MAP" "$WORKSPACE"; do
  if [[ ! -e "$path" ]]; then
    echo "error: required path is missing: $path" >&2
    exit 1
  fi
done

if [[ -n "${SYSML_BIN:-}" ]]; then
  SYSML_CMD=("$SYSML_BIN")
else
  SYSML_CMD=(cargo run --quiet -p sysml-cli --)
fi

rm -rf "$VIEWER_OUT"
mkdir -p "$VIEWER_OUT/fixtures"

(
  cd "$APP_DIR"
  npx vite build --config vite.embed.config.ts
  cp -R dist-embed/. "$VIEWER_OUT/"
)

# Vite copies these third-party text assets with CRLF/trailing whitespace.
# Normalize only line endings/trailing horizontal space so generated output
# satisfies the repository's whitespace check without changing their content.
python3 - "$VIEWER_OUT" <<'PY'
import pathlib
import re
import sys

viewer = pathlib.Path(sys.argv[1])
paths = [viewer / 'LICENSE-IBMPlex-OFL-1.1.txt', *viewer.glob('assets/elk-worker.min--*.js')]
for path in paths:
    path.write_text(re.sub(r"[ \t]+(?=\n)", "", path.read_text()))
PY

while IFS=$'\t' read -r stem view variants; do
  [[ -z "$stem" || "$stem" == \#* ]] && continue
  IFS=',' read -r -a variant_list <<< "$variants"
  for variant in "${variant_list[@]}"; do
    case "$variant" in
      collapsed) suffix='' ; args=() ;;
      expanded) suffix='-expanded' ; args=(--expand-all) ;;
      *) echo "error: unknown fixture variant '$variant' in $MAP" >&2; exit 1 ;;
    esac
    output="$VIEWER_OUT/fixtures/${stem}${suffix}.json"
    (
      cd "$SYSML_DIR"
      "${SYSML_CMD[@]}" export viewmodel --workspace "$WORKSPACE" --view "$view" "${args[@]}" --output "$output"
    )
  done
done < "$MAP"

python3 - "$VIEWER_OUT" <<'PY'
import json
import pathlib
import sys

viewer = pathlib.Path(sys.argv[1])
fixtures = sorted((viewer / 'fixtures').glob('*.json'))
if not fixtures:
    raise SystemExit('error: fixture bake produced no JSON files')
for fixture in fixtures:
    value = json.loads(fixture.read_text())
    required = {'frame', 'interactions', 'non_graph', 'scene', 'text_map', 'tokens'}
    missing = required.difference(value)
    if missing:
        raise SystemExit(f'error: {fixture} is not a ViewModel; missing {sorted(missing)}')
print(f'baked {len(fixtures)} validated ViewModel fixtures')
PY
