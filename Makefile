# Beasiswa88 Makefile
#
# Kept intentionally small. Same calm pattern as Rumi, but only with
# targets that exist in this repository today.
#
# ── Desktop release ────────────────────────────────────────────────────────
# make release-macos  — build the macOS desktop app for Apple Silicon
#
# ── Development ────────────────────────────────────────────────────────────
# make dev            — start the Tauri dev server
# make build          — standard production build
# make check          — cargo check + frontend build
# make fmt            — cargo fmt
# make lint           — clippy + tsc
# make clean          — remove build artefacts

.PHONY: dev build release-macos check fmt lint clean

release-macos:
	pnpm tauri build --target aarch64-apple-darwin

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
