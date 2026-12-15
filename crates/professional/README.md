# professional

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `talent-core` | Skills, experiences, certifications, languages, portfolio. | Planned |
| `career-core` | Career goals, history and preferences. | Planned |
| `skills-taxonomy-core` | IT skills taxonomy, equivalences and synonyms (TechDir-specific data, not a universal taxonomy system). | Planned |
| `availability-core` | Availability, work modes and preferences. | Planned |
| `relationship-core` | Connections, followers, followed companies, relationships. | Planned |
| `endorsement-core` | Recommendations and references. | Planned |
| `community-core` | Groups, communities and participation. | Planned |
| `activity-core` | Posts, updates and feed. | Planned |

See `crates/professional/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
