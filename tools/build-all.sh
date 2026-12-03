#!/bin/bash
# Build both English and Russian editions of The SysML v2 Book
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "=== Building English edition ==="
mdbook build
echo "English book built to _book/"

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
echo "Russian book built to _book/ru/"

echo ""
echo "=== Build complete ==="
echo "English: _book/"
echo "Russian: _book/ru/"
