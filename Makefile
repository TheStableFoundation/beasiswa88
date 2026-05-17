# Beasiswa88 Makefile
#
# Release helpers copied from the Rumi pattern and adapted for Beasiswa88.
# Only the scripts that actually exist in this repository are wired here.
#
# ── macOS App Store / desktop ─────────────────────────────────────────────
# make asmacos         — full pipeline: build → sign → upload
# make asmacos-build   — build only
# make asmacos-sign    — sign only
# make asmacos-upload  — upload only
# make release-macos   — direct macOS desktop build
#
# ── iOS App Store ─────────────────────────────────────────────────────────
# make asios           — full pipeline: clean → init → icons → override → build → upload
# make asios-clean     — remove generated Apple project
# make asios-init      — tauri ios init
# make asios-icons     — regenerate icons
# make asios-override  — copy gen-override/apple into gen/apple
# make asios-build     — build only
# make asios-upload    — upload only
#
# ── Icons ─────────────────────────────────────────────────────────────────
# make gim             — regenerate mobile icons
# make gimas           — regenerate macOS / App Store icons
#
# ── Development ───────────────────────────────────────────────────────────
# make dev             — start the Tauri dev server
# make build           — standard production build
# make check           — cargo check + frontend build
# make fmt             — cargo fmt
# make lint            — clippy + tsc
# make clean           — remove build artefacts

.PHONY: \
	dev build check fmt lint clean release-macos \
	asmacos asmacos-build asmacos-sign asmacos-upload \
	asios asios-clean asios-init asios-icons asios-override asios-build asios-upload \
	gim gimas

asmacos:
	./scripts/build-appstore.sh all

asmacos-build:
	./scripts/build-appstore.sh build

asmacos-sign:
	./scripts/build-appstore.sh sign

asmacos-upload:
	./scripts/build-appstore.sh upload

release-macos:
	pnpm tauri build --target aarch64-apple-darwin

asios:
	./scripts/build-ios.sh all

asios-clean:
	./scripts/build-ios.sh clean

asios-init:
	./scripts/build-ios.sh init

asios-icons:
	./scripts/build-ios.sh icons

asios-override:
	./scripts/build-ios.sh override

asios-build:
	./scripts/build-ios.sh build

asios-upload:
	./scripts/build-ios.sh upload

gim:
	./scripts/generate-icon-mobile.sh

gimas:
	./scripts/generate-icon-mas.sh

dev:
	pnpm tauri dev

build:
	pnpm tauri build

check:
	cargo check --manifest-path src-tauri/Cargo.toml
	pnpm build

fmt:
	cargo fmt --manifest-path src-tauri/Cargo.toml --all

lint:
	cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
	pnpm tsc --noEmit

clean:
	cargo clean --manifest-path src-tauri/Cargo.toml
	rm -rf dist
