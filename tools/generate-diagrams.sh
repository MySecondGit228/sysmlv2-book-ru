#!/usr/bin/env bash
# Backward-compatible entry point for regenerating every diagram embedded in
# the book. See build-viewer.sh for prerequisites and the fixture contract.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec "$SCRIPT_DIR/build-viewer.sh" "$@"
