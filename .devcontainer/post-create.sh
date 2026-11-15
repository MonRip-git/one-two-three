#!/usr/bin/env bash
set -euo pipefail
git lfs install --skip-repo >/dev/null 2>&1 || true
mkdir -p "$HOME/.cache" "$HOME/go/bin" "$HOME/.local/bin"

# Enable Yarn via Corepack into a user-writable directory. The default target
# (/usr/bin) is not writable by the vscode user, which causes "yarn: command
# not found" (exit code 127) on rebuild. ~/.local/bin is already on PATH.
corepack enable --install-directory "$HOME/.local/bin"
corepack prepare yarn@1.22.22 --activate
yarn install --frozen-lockfile

echo "Dev Workbench ready."
echo "Yarn $(yarn --version) enabled. Run: yarn build"
