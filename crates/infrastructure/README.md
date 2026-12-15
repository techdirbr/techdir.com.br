# infrastructure

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `api-client-core` | Call abstractions and errors. | Planned |
| `websocket-core` | Protocols and connection lifecycle. | Planned |
| `sync-core` | Cursors, synchronization and conflicts. | Planned |
| `offline-core` | Pending operations and offline behavior. | Planned |
| `cache-core` | Cache policy and abstraction. | Planned |
| `config-core` | Validated TechDir configuration (no universal instance system). | Planned |
| `feature-flags-core` | Controlled TechDir feature activation; never authorization. | Planned |
| `i18n-core` | Locale, dates, numbers and formats. | Planned |
| `telemetry-core` | Events, tracing and metrics (redacted; no message content or secrets). | Planned |
| `crypto-core` | Only recognized primitives/libraries; never implement own cryptographic algorithms. | Planned |

See `crates/infrastructure/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
