#!/usr/bin/env bash
set -euo pipefail
git lfs install --skip-repo >/dev/null 2>&1 || true
mkdir -p "$HOME/.cache" "$HOME/go/bin"
echo "Dev Workbench ready."
echo "Next: ./scripts/verify-tools.sh && ./scripts/smoke-test.sh"
