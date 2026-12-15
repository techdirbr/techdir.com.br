# Monorepo bootstrap record

Date: 2026-12-15

## Purpose

This record documents the structure/configuration stage of the TechDir monorepo bootstrap. It is not an implementation of application features. No app is runnable yet.

## Source reconciliation

| Source | Role in this bootstrap |
| --- | --- |
| `docs/techdir-architecture-bootstrap.md` | Authoritative layout and stack. Single TechDir monorepo ("TechDir First"); `branding/` at root; WASM/UniFFI bindings under `crates/bindings/`; no top-level `tests/` or `packages/rust-wasm/`. |
| `docs/techdir-architecture-bootstrap (1).md` | Older variant. Its `packages/rust-wasm/` and top-level `tests/` locations are kept only as documented redirects/cross-cutting areas so older references do not break. Its root `assets/` folder was removed on the owner's decision (2026-12-15); brand assets live in `branding/` and `branding/illustrations/` is reserved by the owner for future use. |
| `docs/techdir-responses.md` | Conversation record. Its two-repository `develop-your-directory` plan is superseded by the single-monorepo decision in the active specification. |
| `docs/techdir-pentapro-specification.md` | Legacy DevDir draft. Methodology and privacy doctrine reused; brand, platform scope and package assumptions superseded. |
| Business plans | Product scope, free network model, service revenue, six locales and launch priorities. No prices or projections exist; none were invented. |

Existing PentaPRO state was preserved: `.agents/skills/` (installed skills), `.opencode/agents/` (factory roles), `docs/agents/` (tracker/domain/PDSA records), `pentapro/` (specification), and the source inputs under `docs/` root files.

## Structure created

- Applications: `apps/{web,android,desktop,browser-extension,api,mcp-server}` — each with `README.md` and `AGENTS.md`; source/test folders are empty placeholders (`.gitkeep`) for the first sprint.
- Shared Rust target taxonomy: `crates/{foundation,professional,recruitment,intelligence,trust,communication,infrastructure,server,bindings}` each contain a README listing the planned crates as a roadmap and an `AGENTS.md` with domain rules. **No individual crate folder was created**: the architecture bootstrap explicitly warns against creating dozens of empty crates, and a crate is created only when a real consumer, test or domain boundary justifies it. No crate is a compilable Cargo member yet.
- TypeScript packages: `packages/{api-client-ts,api-contracts,design-tokens,ui-web,config-typescript,config-eslint}`, with minimal manifests. `packages/rust-wasm/` is a redirect README to `crates/bindings/`.
- Supporting areas: `branding/{logos,avatars,fonts,illustrations}`, `docs/{...}`, `infrastructure/{...}`, `scripts/{...}`, `tests/{contracts,integration,e2e}`, `.agents/{agents,policies}`, `.github/{workflows,ISSUE_TEMPLATE}`.
- Documentation redirect folders (`packages/rust-wasm/`, `tests/`) state clearly that they are not a second canonical source. Root `assets/` was removed by owner decision; there is no second brand-asset location.

## Configuration created

| Area | Files |
| --- | --- |
| Rust workspace | `Cargo.toml` (resolver 2, empty members until crates exist), `Cargo.lock`, `rust-toolchain.toml`, `rustfmt.toml`, `clippy.toml` |
| TypeScript workspace | `package.json` (pnpm 10.0.0 pinned), `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `turbo.json`, app/package manifests, shared strict `tsconfig.base.json` |
| Developer experience | `justfile`, `.editorconfig`, `.env.example` (names only; no secrets), stack-specific `.gitignore` additions |
| Repository governance | `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `THIRD_PARTY_NOTICES.md`, PR template, issue templates, initial CI workflow |
| Agent guidance | Root `AGENTS.md`, one `AGENTS.md` per app, one per crate domain group |
| Android | `settings.gradle.kts` name/repositories only, `gradle.properties`; no wrapper or app module yet |

## Verification performed

Executed locally on 2026-12-15:

- `node scripts/checks/validate-structure.mjs` — passed.
- `just check` — passed (structure validation + Cargo workspace metadata).
- `cargo metadata --format-version 1 --no-deps` — passed; `cargo generate-lockfile` produced `Cargo.lock`.
- `npx -y pnpm@10.0.0 install --lockfile-only --ignore-scripts` — passed; resolved all 9 workspace projects and produced `pnpm-lock.yaml`. A globally installed `pnpm` binary is still missing in this environment.

Not performed or not claimed:

- No application compiles: there is no Next.js, Axum, Iced, WXT, Android/Gradle-wrapper or RMCP code yet.
- No test suite, migration, OpenAPI generation, Docker build, device test or CI run was executed.
- `just check-rust`, `check-web`, `build-web`, `build-extension`, `check-android` and `check-desktop` are future sprint targets; they will fail honestly until the corresponding scaffolds exist.

## Specification check

The active change `pentapro/changes/techdir-launch-foundation/` remains consistent with this structure: single monorepo, backend authority, shared Rust boundaries, OpenAPI contract, SQLite first, six locales and TechDir First scope. Adjustments made during this bootstrap:

- Production setup rows updated: structure/config stage exists; app implementation remains pending.
- `TASK-003` split into a completed structure/configuration stage and a pending compiling-apps stage.
- Readiness remains `Blocked` for INC-1 (owner decisions) and for MS-1/MS-2 environment prerequisites (global pnpm, Gradle wrapper/version).

## Self-audit correction (2026-12-15)

While creating the structure, I initially generated 60 empty planned-crate directories (one per crate name in the architecture taxonomy), each with a README. That directly violates the architecture bootstrap's rule: "Não criar dezenas de crates vazios" / "never fill the repo with empty crates/agents/workflows just to reproduce the ideal tree". The bootstrap is an evolutionary reference, not a creation checklist.

Correction applied: all 60 empty planned-crate directories were removed. Each crate group now has a single README listing the planned crates as a roadmap (with responsibility and "Planned" status), plus its `AGENTS.md`. A crate is created only when a real consumer, test or domain boundary justifies it. No git history was affected (all changes were untracked at the time). No README, AGENTS.md or specification file was deleted.

## Next sprint prerequisites

1. Owner-approved user stories and entity/relationship model.
2. Decisions for the blocking OPEN items in `pentapro/changes/techdir-launch-foundation/project.md`.
3. First real client-safe crate with a consumer and tests (no speculative crate creation).
4. App scaffolds with real lockfile-resolved dependencies, then update `justfile`/CI to the actual commands before claiming they work.
