# TechDir task runner. Targets that require a scaffold that does not exist yet
# say so explicitly instead of pretending to succeed.

default:
    @just --list

# Report-only: prints tool versions. It installs nothing and missing tools are
# reported without failing, so read the output instead of assuming success.
bootstrap:
    node scripts/checks/validate-structure.mjs
    @echo "Toolchain check:"
    @rustc --version || echo "  rustc: missing"
    @cargo --version || echo "  cargo: missing"
    @node --version || echo "  node: missing"
    @pnpm --version || echo "  pnpm: missing - install pnpm >= 10 (see README)"
    @java -version 2>&1 | head -1 || echo "  java: missing"

check:
    node scripts/checks/validate-structure.mjs
    cargo metadata --format-version 1 --no-deps > /dev/null && echo "cargo workspace metadata: ok"

check-rust:
    cargo fmt --all -- --check
    cargo clippy --workspace --all-targets -- -D warnings
    cargo test --workspace

check-web:
    pnpm --filter @techdir/web lint
    pnpm --filter @techdir/web typecheck
    pnpm --filter @techdir/web test

build-web:
    pnpm --filter @techdir/web build

build-extension:
    pnpm --filter @techdir/browser-extension build

check-android:
    cd apps/android && ./gradlew test

check-desktop:
    cargo check -p techdir-desktop
