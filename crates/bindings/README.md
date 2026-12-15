# bindings

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `techdir-wasm` | WASM bindings for Web/extension. | Planned |
| `techdir-uniffi` | UniFFI bindings for Android/Kotlin. | Planned |
| `chat-wasm` | WASM bindings for chat processing. | Planned |
| `chat-uniffi` | UniFFI bindings for chat processing. | Planned |

See `crates/bindings/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
