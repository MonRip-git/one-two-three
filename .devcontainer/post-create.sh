#!/usr/bin/env bash
set -euo pipefail
git lfs install --skip-repo >/dev/null 2>&1 || true
mkdir -p "$HOME/.cache" "$HOME/go/bin" "$HOME/.local/bin"

# Fail fast if the container was built with an older Node.js than the project requires.
node_major="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$node_major" -lt 22 ]; then
  echo "Node.js >=22 required, found $(node -v)" >&2
  exit 1
fi

# Enable Yarn via Corepack into a user-writable directory. The default target
# (/usr/bin) is not writable by the vscode user, which causes "yarn: command
# not found" (exit code 127) on rebuild. ~/.local/bin is already on PATH.
corepack enable --install-directory "$HOME/.local/bin"
corepack prepare yarn@1.22.22 --activate
yarn install --frozen-lockfile

playwright_mcp_version="${PLAYWRIGHT_MCP_VERSION:-0.0.86}"
playwright_version="${PLAYWRIGHT_VERSION:-1.66.0-alpha-2026-11-18}"
npm install --global --prefix "$HOME/.local" "@playwright/mcp@${playwright_mcp_version}"
npx --yes "playwright@${playwright_version}" install chromium

echo "Dev Workbench ready."
echo "Yarn $(yarn --version) enabled. Run: yarn build"
