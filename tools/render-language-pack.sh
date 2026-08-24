#!/usr/bin/env bash
# Re-render the Language Reference section and refresh the raw language-pack
# JSON shipped with the book.
#
# Requires a sibling sysml-rs checkout with a generated language pack at
# references/sysmlv2/derived/language-pack (see tools/spec-index/README.md
# there for how to fetch sources and generate it). The rendered pages under
# src/language-reference/ and the JSON under src/language-pack/ are committed
# so readers and the Pages build do not need Rust tooling.
#
# Usage:
#   ./tools/render-language-pack.sh
#   SYSML_DIR=/path/to/sysml-rs ./tools/render-language-pack.sh
set -euo pipefail

BOOK_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SYSML_DIR="${SYSML_DIR:-$BOOK_DIR/../sysml-rs}"
PACK_DIR="${SYSML_LP_PACK_DIR:-$SYSML_DIR/references/sysmlv2/derived/language-pack}"

for path in "$SYSML_DIR/tools/spec-index" "$PACK_DIR/manifest.json"; do
  if [[ ! -e "$path" ]]; then
    echo "missing: $path" >&2
    echo "expected a sibling sysml-rs checkout with a generated language pack" >&2
    exit 1
  fi
done

# Rendered markdown section (the renderer wipes and recreates the directory).
(cd "$SYSML_DIR" && cargo run -p spec-index -- language-pack render-mdbook \
  "$BOOK_DIR/src/language-reference")

# Raw JSON for tools and agents: the cards, the lookup indexes, and the
# manifest. Deliberately NOT copied: examples/ and evals/ (gate fixtures),
# evidence.jsonl (internal test evidence), retrieval/ (BM25 chunk layer that
# duplicates card content), report/completeness/known-gaps (generator
# bookkeeping). mdBook ships non-.md files under src/ verbatim.
OUT="$BOOK_DIR/src/language-pack"
rm -rf "$OUT"
mkdir -p "$OUT"
cp -r "$PACK_DIR/cards" "$PACK_DIR/indexes" "$OUT/"
cp "$PACK_DIR/manifest.json" "$OUT/"

echo "rendered section: $BOOK_DIR/src/language-reference"
echo "raw JSON:         $OUT ($(du -sh "$OUT" | cut -f1))"
