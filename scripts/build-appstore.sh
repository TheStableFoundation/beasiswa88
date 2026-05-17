#!/usr/bin/env bash
# build-appstore.sh
#
# Full App Store pipeline for Beasiswa88:
#   1. Build   — cargo tauri build (App Store config, datetime CFBundleVersion)
#   2. Sign    — xcrun productbuild
#   3. Upload  — xcrun altool

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APPSTORE_CONFIG="${REPO_ROOT}/src-tauri/tauri.prod-macos-appstore.conf.json"

SIGNING_IDENTITY="${SIGNING_IDENTITY:-}"
ASC_API_KEY="${ASC_API_KEY:-L84N624YQH}"
ASC_ISSUER_ID="${ASC_ISSUER_ID:-b4e8d369-8b7d-4538-8435-643b73237575}"
APP_NAME="${APP_NAME:-Beasiswa88}"
TARGET_TRIPLE="${TARGET_TRIPLE:-aarch64-apple-darwin}"

APP_PATH="${REPO_ROOT}/src-tauri/target/${TARGET_TRIPLE}/release/bundle/macos/${APP_NAME}.app"
PKG_PATH="${REPO_ROOT}/${APP_NAME}.pkg"

step() { echo ""; echo "── $* ──────────────────────────────────────────────"; }
ok()   { echo "✅  $*"; }
fail() { echo "❌  $*" >&2; exit 1; }

do_build() {
  step "1/3  Build"

  [[ -f "$APPSTORE_CONFIG" ]] || fail "Config not found: $APPSTORE_CONFIG"

  BUNDLE_VERSION="$(date -u +"%Y%m%d.%H%M")"
  BUNDLE_VERSION_JSON="{\"bundle\":{\"macOS\":{\"bundleVersion\":\"${BUNDLE_VERSION}\"}}}"

  cargo tauri build \
    --bundles app \
    --target "${TARGET_TRIPLE}" \
    --config "${APPSTORE_CONFIG}" \
    --config "${BUNDLE_VERSION_JSON}"

  [[ -d "$APP_PATH" ]] || fail "Build succeeded but .app not found at: $APP_PATH"
  ok "Build complete → ${APP_PATH}"
}

do_sign() {
  step "2/3  Sign"

  [[ -d "$APP_PATH" ]] || fail ".app not found: ${APP_PATH}. Run 'build' first."
  [[ -n "$SIGNING_IDENTITY" ]] || fail "SIGNING_IDENTITY is not set. Export the SHA-1 fingerprint of your installer certificate."

  xcrun productbuild \
    --sign "${SIGNING_IDENTITY}" \
    --component "${APP_PATH}" /Applications \
    "${PKG_PATH}"

  [[ -f "$PKG_PATH" ]] || fail "productbuild succeeded but .pkg not found at: $PKG_PATH"
  ok "Signed → ${PKG_PATH}"
}

do_upload() {
  step "3/3  Upload"

  [[ -f "$PKG_PATH" ]] || fail ".pkg not found: ${PKG_PATH}. Run 'sign' first."
  [[ -n "$ASC_API_KEY" ]] || fail "ASC_API_KEY is not set."
  [[ -n "$ASC_ISSUER_ID" ]] || fail "ASC_ISSUER_ID is not set."

  set +e
  UPLOAD_OUTPUT=$(xcrun altool \
    --upload-app \
    --type macos \
    --file "${PKG_PATH}" \
    --apiKey "${ASC_API_KEY}" \
    --apiIssuer "${ASC_ISSUER_ID}" 2>&1)
  UPLOAD_STATUS=$?
  set -e

  echo "$UPLOAD_OUTPUT"

  if [[ $UPLOAD_STATUS -ne 0 ]] || echo "$UPLOAD_OUTPUT" | grep -Eq "UPLOAD FAILED|Validation failed|ERROR:"; then
    fail "Upload failed. See altool output above."
  fi

  ok "Uploaded to App Store Connect"
}

STEP="${1:-all}"

case "$STEP" in
  build)  do_build  ;;
  sign)   do_sign   ;;
  upload) do_upload ;;
  all)
    do_build
    do_sign
    do_upload
    echo ""
    echo "🎉  Pipeline complete: built, signed, and uploaded ${APP_NAME}."
    ;;
  *)
    echo "Usage: $0 [build|sign|upload|all]" >&2
    exit 1
    ;;
esac
