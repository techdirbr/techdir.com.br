# communication

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `chat-core` | Conversation state and rules. | Planned |
| `chat-protocol` | DTOs, commands, events and versioning. | Planned |
| `chat-transport` | Traits/ports for REST, WebSocket and streams. | Planned |
| `chat-storage` | Abstractions for local cache and outbox (drivers are platform-specific). | Planned |
| `messaging-core` | Integration of messages with the platform domain. | Planned |

See `crates/communication/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
