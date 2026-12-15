# server

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `application` | Server application services and use-case orchestration. | Planned |
| `persistence-sqlite` | SQLite persistence implementations, migrations and transaction boundaries. | Planned |
| `auth-adapter` | Authentication/session adapters and provider integration (auth method pending OPEN-001). | Planned |
| `jobs` | Durable SQLite jobs and transactional-outbox workers. | Planned |
| `server-config` | Typed server configuration loading and validation. | Planned |

See `crates/server/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
