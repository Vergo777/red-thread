#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'HELP'
Usage: bash scripts/bootstrap-cloud.sh [--skip-browser | --with-os-deps]

Install the locked npm dependencies and Playwright Chromium for The Red Thread.
Provision the exact Node version from .nvmrc before running this script.
  --skip-browser   Install npm dependencies only.
  --with-os-deps   Also install Chromium system packages in a disposable Linux VM.
HELP
}

browser_mode=browser
case "${1:-}" in
  "") ;;
  --skip-browser) browser_mode=skip ;;
  --with-os-deps) browser_mode=with-deps ;;
  -h|--help) usage; exit 0 ;;
  *) usage >&2; exit 2 ;;
esac
if (( $# > 1 )); then
  usage >&2
  exit 2
fi

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
node_required=$(<.nvmrc)
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  printf 'Provision Node %s with npm in this environment first.\n' "$node_required" >&2
  exit 1
fi
node_actual=$(node -p 'process.versions.node')
if [[ "$node_actual" != "$node_required" ]]; then
  printf 'Expected Node %s from .nvmrc, found %s.\n' "$node_required" "$node_actual" >&2
  exit 1
fi

export ASTRO_TELEMETRY_DISABLED=1
npm ci --prefer-offline --no-audit --no-fund

case "$browser_mode" in
  with-deps) ./node_modules/.bin/playwright install --with-deps chromium ;;
  browser) ./node_modules/.bin/playwright install chromium ;;
esac

printf 'Installed locked dependencies with Node %s and npm %s.\n' "$node_actual" "$(npm --version)"
printf 'From this checkout, run npm test and npm run build for the smoke check.\n'
