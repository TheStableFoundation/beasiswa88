#!/usr/bin/env bash
# build-ios.sh
#
# Full App Store pipeline for Beasiswa88 (iOS):
#   1. Clean    — rm -rf src-tauri/gen/apple
#   2. Init     — cargo tauri ios init
#   3. Icons    — regenerate app icons
#   4. Override — copy gen-override/apple into gen/apple
#   5. Build    — cargo tauri ios build
#   6. Upload   — xcrun altool

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IOS_CONFIG="${REPO_ROOT}/src-tauri/tauri.prod-ios.conf.json"
GEN_APPLE="${REPO_ROOT}/src-tauri/gen/apple"
GEN_OVERRIDE="${REPO_ROOT}/src-tauri/gen-override/apple"

TAURI_CLI_MANIFEST="${TAURI_CLI_MANIFEST:-${HOME}/Repositories/tauri/Cargo.toml}"
ASC_API_KEY="${ASC_API_KEY:-L84N624YQH}"
ASC_ISSUER_ID="${ASC_ISSUER_ID:-b4e8d369-8b7d-4538-8435-643b73237575}"
APP_NAME="${APP_NAME:-Beasiswa88}"
IPA_PATH="${REPO_ROOT}/src-tauri/gen/apple/build/arm64/${APP_NAME}.ipa"

step() { echo ""; echo "── $* ──────────────────────────────────────────────"; }
ok()   { echo "✅  $*"; }
fail() { echo "❌  $*" >&2; exit 1; }

do_clean() {
  step "Clean"
  rm -rf "${GEN_APPLE}"
  ok "Removed ${GEN_APPLE}"
}

do_init() {
  step "Init"

  [[ -f "$IOS_CONFIG" ]] || fail "Config not found: $IOS_CONFIG"
  [[ -f "$TAURI_CLI_MANIFEST" ]] || fail "Tauri CLI manifest not found: $TAURI_CLI_MANIFEST"

  cargo run --release \
    --manifest-path "${TAURI_CLI_MANIFEST}" \
    -p tauri-cli \
    -- tauri ios init \
    -c "${IOS_CONFIG}"

  ok "Xcode project generated → ${GEN_APPLE}"
}

do_icons() {
  step "Icons"
  "${REPO_ROOT}/scripts/generate-icon-mobile.sh"
  ok "Icons generated"
}

do_override() {
  step "Override"

  if [[ -d "${GEN_OVERRIDE}" ]]; then
    cp -r "${GEN_OVERRIDE}/." "${GEN_APPLE}/"
    ok "Copied ${GEN_OVERRIDE} → ${GEN_APPLE}"
  else
    echo "ℹ️   No overrides found at ${GEN_OVERRIDE}, skipping."
  fi
}

do_build() {
  step "Build"

  [[ -f "$IOS_CONFIG" ]] || fail "Config not found: $IOS_CONFIG"
  [[ -d "$GEN_APPLE" ]] || fail "Xcode project not found at ${GEN_APPLE}. Run 'init' first."

  BUNDLE_VERSION="$(date -u +"%Y%m%d.%H%M")"
  BUNDLE_VERSION_JSON="{\"bundle\":{\"iOS\":{\"bundleVersion\":\"${BUNDLE_VERSION}\"}}}"

  cargo tauri ios build \
    --export-method app-store-connect \
    --config "${IOS_CONFIG}" \
    --config "${BUNDLE_VERSION_JSON}"

  [[ -f "$IPA_PATH" ]] || fail "Build succeeded but .ipa not found at: $IPA_PATH"
  ok "Build complete → ${IPA_PATH}"
}

do_upload() {
  step "Upload"

  [[ -f "$IPA_PATH" ]] || fail ".ipa not found: ${IPA_PATH}. Run 'build' first."
  [[ -n "$ASC_API_KEY" ]] || fail "ASC_API_KEY is not set."
  [[ -n "$ASC_ISSUER_ID" ]] || fail "ASC_ISSUER_ID is not set."

  set +e
  UPLOAD_OUTPUT=$(xcrun altool \
    --upload-app \
    --type ios \
    --file "${IPA_PATH}" \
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
  clean)    do_clean    ;;
  init)     do_init     ;;
  icons)    do_icons    ;;
  override) do_override ;;
  build)    do_build    ;;
  upload)   do_upload   ;;
  all)
    do_clean
    do_init
    do_icons
    do_override
    do_build
    do_upload
    echo ""
    echo "🎉  Pipeline complete: built and uploaded ${APP_NAME} to App Store Connect."
    ;;
  *)
    echo "Usage: $0 [clean|init|icons|override|build|upload|all]" >&2
    exit 1
    ;;
esac
