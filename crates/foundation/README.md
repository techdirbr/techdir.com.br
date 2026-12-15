# foundation

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `identity-core` | Identity and account models. | Planned |
| `account-core` | Account lifecycle and preferences. | Planned |
| `profile-core` | Public/private profile and presentation. | Planned |
| `organization-core` | Companies, teams, members and organizational structure. | Planned |
| `authorization-core` | Permission models/evaluation on the server; final decisions always in the backend. | Planned |
| `notification-core` | Notification preferences, types and state. | Planned |
| `media-core` | Media metadata and rules; effective upload/storage via adapters. | Planned |
| `privacy-core` | Visibility, privacy and data controls. | Planned |
| `consent-core` | Consent and authorization basis for data uses. | Planned |
| `audit-core` | Auditable events and trails. | Planned |

See `crates/foundation/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
