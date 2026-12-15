# intelligence

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `search-core` | Queries, filters and search criteria. | Planned |
| `recommendation-core` | Recommendations. | Planned |
| `ranking-core` | Ordering and relevance; explainable criteria required. | Planned |
| `geolocation-core` | Location, distance, regions and time zones. | Planned |
| `analytics-core` | Metrics and analytical events. | Planned |

See `crates/intelligence/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
