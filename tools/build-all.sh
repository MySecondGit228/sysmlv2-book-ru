#!/bin/bash
# Build both English and Russian editions of The SysML v2 Book
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR/.."

echo "=== Building English edition ==="
mdbook build
echo "English book built to docs/en/"

echo ""
echo "=== Building Russian edition ==="
# mdBook 0.5.x does not support --config flag.
# Workaround: temporarily copy book-ru.toml to book.toml, build, then restore.
cp book.toml book.toml.en.bak
cp book-ru.toml book.toml
mdbook build
# Restore the original
cp book.toml.en.bak book.toml
rm book.toml.en.bak
echo "Russian book built to docs/ru/"

echo ""
echo "=== Copying root index.html ==="
cp tools/deploy-index.html docs/index.html
echo "Root index.html placed at docs/index.html"

echo ""
echo "=== Build complete ==="
echo "English: docs/en/"
echo "Russian: docs/ru/"
echo "Root:    docs/index.html"
