# recruitment

Status: planned crate group; no crate has been created yet. The taxonomy below is a roadmap, not a checklist of empty folders.

Crates are created only when a real consumer, test or domain boundary justifies them (see the architecture bootstrap, section 4.1 and 6). Client-safe crates must not depend on server-only crates, databases, secrets or privileged APIs.

## Planned crates (create on demand)

| Crate | Responsibility | Status |
| --- | --- | --- |
| `opportunity-core` | Jobs, projects, contracts and opportunities. | Planned |
| `application-core` | Application and interest manifestation (the person-opportunity relation). | Planned |
| `matching-core` | Explainable talent-opportunity compatibility; consumes contracts, does not control foreign repositories. | Planned |
| `talent-pool-core` | Talent lists and segments. | Planned |
| `recruitment-core` | Selection processes, stages and pipeline. | Planned |
| `assessment-core` | Assessments and opinions. | Planned |
| `scheduling-core` | Availability and scheduling. | Planned |
| `hiring-core` | Offer, negotiation, acceptance, hiring. | Planned |
| `recruiter-crm-core` | Commercial relationship between recruiter, company and client (not the selection flow). | Planned |

See `crates/recruitment/AGENTS.md` for domain rules and `docs/development/monorepo-bootstrap.md` for the bootstrap record.
