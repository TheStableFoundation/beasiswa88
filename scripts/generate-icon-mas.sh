#!/usr/bin/env bash

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ICON_SOURCE="${REPO_ROOT}/src-tauri/icons/icon.svg"

[[ -f "$ICON_SOURCE" ]] || {
  echo "Icon source not found: $ICON_SOURCE" >&2
  exit 1
}

cargo tauri icon "$ICON_SOURCE"
