#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

node scripts/check-contract.mjs
npx --yes @shreyaskapale/gitagent@latest validate .

EXPORT_PATH="${TMPDIR:-/tmp}/focusflow-system-prompt.txt"
npx --yes @shreyaskapale/gitagent@latest export --format system-prompt -o "$EXPORT_PATH"
printf 'All checks passed. Exported prompt: %s\n' "$EXPORT_PATH"
