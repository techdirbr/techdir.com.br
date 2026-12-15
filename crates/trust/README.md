# trust

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `trust-core` | Trust and reputation indicators. | Planned |
| `verification-core` | Verification of people, companies and credentials, with explicit scope. | Planned |
| `moderation-core` | Reports, review and moderation. | Planned |
| `fraud-detection-core` | Fraud, spam and abuse signals. | Planned |

See `crates/trust/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
