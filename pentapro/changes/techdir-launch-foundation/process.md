# PROCESS · Change

Baseline: greenfield. `pentapro/process/` holds Pending scaffolds. This change is the first specification. Authority for implementation, acceptance, consolidation, archive and publication is recorded separately below; none is inferred.

## Document metadata and resume state

| Field | Value |
| --- | --- |
| Template version | 4.1.2 |
| Product name and one-sentence purpose | TechDir - a bilateral professional opportunity network connecting Brazilian technology talent to companies, recruiters and opportunities in Brazil and worldwide. |
| Document owner and decision-makers | Specification owner: PentaPRO orchestrator. Product owner/decision-maker: TechDir maintainer. Technical decisions delegated within this specification. |
| Specification version, updated date, and document status | 0.1.6, 2026-12-15, Draft |
| Target release or increment | INC-1 launch foundation (with INC-2..INC-5 recorded for later) |
| Change context and baseline | New software (greenfield). No code or accepted specification baseline. Inputs: `docs/` (business plans, architecture bootstrap, conversation record, legacy DevDir PentaPRO draft). |
| Repository and authoritative specification files | `techdirbr/techdir.com.br`; this change at `pentapro/changes/techdir-launch-foundation/`; root baseline `pentapro/` (Pending scaffolds). |
| Supported platforms and distribution channel | Web (responsive), Rust API, MCP server; Android, Desktop and browser extension in the monorepo with product timing per `OPEN-010`/`OPEN-019`/`OPEN-021`. Distribution `Pending`. |
| License and ownership constraints | MIT (`LICENSE`), copyright TechDir. Third-party licenses must be inventoried. |
| Related feature specifications, decisions, and runbooks | `product.md` FEAT-001..FEAT-011; `project.md` DEC-001..DEC-029; `production.md` RB-001..RB-008; `proof.md` CHECK families. |
| Applicable software profiles and domain concerns | Combined: Web/services/SaaS; Mobile/desktop/offline; Libraries/SDKs/APIs/platforms (shared crates, MCP); AI/ML/agent features (AI resources, future matching); Accessibility/localization; Security/privacy/abuse; Impact on people; Regulated/contractual (LGPD and recruitment law, applicability unverified); Commercial products/launch/customer operations. Not applicable: embedded/IoT, games, data pipelines as a product, CLI/automation as a product surface. |
| Current specification focus | Specification and feasibility; no implementation authorized. |
| Next increment readiness | Blocked for INC-1; the bootstrap prerequisite (MS-1/MS-2) is Blocked on environment prerequisites. |
| Readiness scope, assessor, basis, and date | This change, INC-1 vs MS-1/MS-2; assessed by the PentaPRO orchestrator on 2026-12-15 from this specification and the source documents; environment checked for Rust, Node, Java, Android SDK, Docker, just (pnpm missing, Gradle version unverified). |
| Pending question references | `OPEN-001`, `OPEN-003`, `OPEN-004`, `OPEN-007`, `OPEN-011`, `OPEN-012`, `OPEN-013`, `OPEN-014`, `OPEN-015` block INC-1; others are non-blocking or later. |
| Cross-file update state | Consistent (all six files written in this pass; no external concurrent change). |
| Last completed focus | Initial five-pillar specification from the source documentation. |
| Next action | Owner reviews this change and resolves the blocking open decisions; then specification acceptance and (separately) authorization of MS-1. |

`Confirmed` = supported by cited project evidence or a decision by the responsible person/agent within explicit delegation. `Proposed` = recommendation awaiting decision. `Pending` = missing, disputed or unresolved (linked to an open question in PROJECT). Verification is separate: a confirmed requirement can remain unverified.

## Coverage and authoritative artifacts

| Pillar / concern | Disposition | Detail or canonical artifact / revision | Owner | Reason / resolution trigger |
| --- | --- | --- | --- | --- |
| PRODUCT | Included | `product.md` (FEAT-001..011, REQ/NFR, INV-001..012) | Specification owner | - |
| PROJECT | Included | `project.md` (architecture, DEC-001..029, OPEN-001..022, RISK-001..018) | Specification owner | - |
| PRODUCTION | Included | `production.md` (environments, release, recovery, operations, RB-001..008) | Specification owner | - |
| PROOF | Included | `proof.md` (traceability, check families, validation, gates) | Specification owner | - |
| PROCESS | Included | This file | Specification owner | - |
| Business and market context | Linked | `docs/techDir_Plano_Estrategico_e_Operacional_v1.1.md`; `docs/TechDir_Plano_Empreendedor_MVP_e_Crescimento_v1.0.pdf` | Owner | Market/size/willingness-to-pay hypotheses remain unvalidated. |
| Architecture and monorepo | Linked | `docs/techdir-architecture-bootstrap.md` (+ older variant) | Technical owner | Target taxonomy; create only real boundaries. |
| Legacy DevDir specification | Linked, superseded | `docs/techdir-pentapro-specification.md` (v0.4.0-draft, never accepted) | Specification owner | Its methodology/privacy doctrine is reused; brand, platform scope and package assumptions are stale (`DEC-026`). |
| Conversation record | Linked | `docs/techdir-responses.md` (12,047 lines; includes superseded two-repository plan) | Specification owner | `DEC-001` supersedes the two-repository DYD plan. |
| OpenAPI contract | Pending | To live in `packages/api-contracts/` (ARCH) | API owner | Created in MS-3. |
| Data dictionary / migrations | Pending | API persistence crate / migrations | Backend owner | Created in MS-3. |
| ADR registry | Pending | Decisions are in `project.md` for now; a separate `docs/adr/` may be added only if it has a consumer. | Technical owner | Avoid duplicate decision stores. |
| Threat model | Pending | To be produced in MS-3/MS-5 from `project.md#security-design` | Security owner | Required before release. |
| Operations runbooks | Pending | `production.md` RB-001..RB-008 are planned, not executed | Operations owner | Exercise before launch. |
| Test evidence | Pending | `proof.md` (all Unverified) | QA/verification owner | No tests executed. |
| Accessibility | Pending | NFR-009; target proposed | Product owner | Approve target and test scope (`OPEN-009`). |
| Localization | Pending | REQ-042; six locales | Localization owner | Translation workflow and default (`OPEN-005`). |
| Legal/privacy review | Pending | LGPD and contracts named in PRODUCT | Owner with counsel | `OPEN-014`; no compliance claimed. |
| Future branding/instance extraction | Deferred | `DEC-029`; `NG-002`/`NG-003`; `branding/` + `packages/design-tokens` | Product owner | Returns only with concrete demand for a derived directory product; no generic mechanism now. |

## Revision history

| Version / date / author | Material change and reason | Affected IDs / artifacts | Decision or acceptance reference |
| --- | --- | --- | --- |
| 0.1.0 / 2026-12-15 / PentaPRO orchestrator | Initial specification consolidated from `docs/`: business plans, architecture bootstrap, conversation record and legacy DevDir draft. | All six change files | Draft only; no acceptance |
| 0.1.1 / 2026-12-15 / PentaPRO orchestrator | Repairs from the author and independent specification reviews: visibility matrix, cache exposure rule, moderation model, journey table, AC/check definitions, blocking-set alignment, post-acceptance messaging, platform-readiness correction. | PRODUCT, PROJECT, PRODUCTION, PROOF, PROCESS | Draft only; no acceptance |
| 0.1.2 / 2026-12-15 / PentaPRO orchestrator | Owner decisions: root `assets/` removed; `branding/illustrations/` reserved; branding recorded as a future customization seam (`DEC-029`) with no generic instance mechanism now. | PROJECT, PROCESS; repository structure | Owner instruction 2026-12-15 |
| 0.1.3 / 2026-12-15 / PentaPRO orchestrator | Owner decision: six root artifacts are maintained in PT-BR (`README`, `CONTRIBUTING`, `SECURITY`, `CODE_OF_CONDUCT`, `THIRD_PARTY_NOTICES`, `LICENSE`); the canonical MIT English text prevails in LICENSE. All other artifacts remain English. | `DEC-022`; root artifacts; AGENTS.md | Owner instruction 2026-12-15 |
| 0.1.4 / 2026-12-15 / PentaPRO orchestrator | Full artifact review before the initial publication: fixed README stale claims/links, ignored personal `.vscode/` state, removed an empty Android wrapper placeholder, explained reserved branding assets. Publication scope of the source documents in `docs/` awaits owner confirmation because the GitHub repository is public. | README, .gitignore, branding guidelines, apps/android; PROCESS review record `F-17` | Owner request 2026-12-15 |
| 0.1.5 / 2026-12-15 / PentaPRO orchestrator | Post-publication synchronization review: fixed the `DEC-022` language summary in PROJECT and a missing heading in the bootstrap record; verified remote CI success. Initial publication remains commit `022f3b8`; this revision is pending the next authorized push. | PROJECT, PROCESS, `docs/development/monorepo-bootstrap.md`; review record `F-18` | Owner request 2026-12-15 |
| 0.1.6 / 2026-12-15 / PentaPRO orchestrator | Independent `factory-spec` review dispositions: clarified recruiters' send vs scoped-visibility levels (FEAT-005), defined the Stage B first slice (API + one client-safe crate + Web journey), aligned DEC range/language rule, fixed decision links to the active change, clarified contribution status, added the private vulnerability-reporting channel, added planned status to crate-domain guidance, recorded lesson `LL-001`, and corrected `just bootstrap` wording (report-only). | PRODUCT, PROJECT, PROCESS, AGENTS.md facets, README, CONTRIBUTING, SECURITY, docs/agents; review record `F-19` | Owner request 2026-12-15 |

## Identifiers and status vocabulary

| Prefix | Typical record | Authoritative home |
| --- | --- | --- |
| `DISC`, `OBJ`, `MET` | Discovery finding, objective, measure | PRODUCT |
| `REQ`, `NFR`, `AC`, `FEAT`, `INV`, `JRN`, `NG`, `ACT` | Requirement, quality requirement, acceptance criterion, feature, invariant, journey, non-goal, actor | PRODUCT |
| `ASM`, `RISK`, `OPEN`, `DEC`, `DEP` | Assumption, risk, open question, decision, dependency | PROJECT |
| `CHECK`, `VAL`, `EVID` | Planned check family, validation activity, execution evidence | PROOF |
| `TASK`, `MS` | Task, milestone | PROCESS |
| `RB` | Runbook | PRODUCTION |

Status vocabularies are kept distinct: document `Draft/Reviewed/Accepted/Superseded`; statement `Confirmed/Proposed/Pending`; record lifecycle `Active/Deferred/Superseded/Retired`; verification `Pass/Fail/Unverified`; readiness `Not assessed/Blocked/Ready for the next increment`; decision `Proposed/Accepted/Superseded/Rejected`; availability per project stage. IDs are never reused after retirement.

## Development cycle

| Stage / handoff | Responsible worker / accountable decision-maker | Input and output artifacts | Gate / evidence reference | Escalation or backup |
| --- | --- | --- | --- | --- |
| Specify | PentaPRO orchestrator / owner | Sources -> this active change | G1 after review | Owner |
| Review | Independent reviewer (separate session when available) / owner | This change -> findings in PROCESS | G1 | Self-review disclosed if no independent reviewer |
| Decide | Owner | Blocking OPEN items -> decisions | G1/G2 | Owner |
| Bootstrap | Implementer (agent) / technical lead | MS-1/MS-2 tasks -> compiling monorepo + shared-Rust proof | G2/G3 | Owner |
| Implement increment | Implementer / technical lead | TASK-005..021 -> code, migrations, contracts, tests | G3 | Reviewer |
| Verify | Verifier/QA / technical lead | Revision-bound checks -> `proof.md` evidence | G3 | Independent reviewer |
| Review | Peer/security reviewer / owner | Diff + evidence -> findings | G3 | Owner |
| Accept | Owner | Demonstrated result + limits -> acceptance record | G5 | Owner |
| Consolidate/archive/deliver | Orchestrator / owner | Accepted change -> baseline; archive; commit/push (with authority) | G6 | Owner |
| Release/launch | Authorized operator / owner | Release evidence -> deployment; launch evidence -> public availability | Separate release/launch gates | Owner |

## Increment readiness, authority, and completion

Checklist for INC-1:

- Outcome, users, selected scope, exclusions, evidence/hypotheses: **explicit** (PRODUCT).
- Behavior, permissions, important failures, quality constraints, observable acceptance: **substantially drafted**, but several acceptance details depend on blocking decisions.
- Necessary design, contracts, dependencies, feasibility, privacy/safety, operational constraints: **partly resolved**; architecture is defined, contracts are proposed, legal/privacy review not performed.
- Required checks feasible; environments/access/data/roles available: **planned**; no tests executed; staging/hosting not provisioned.
- Blocking questions/conflicts resolved: **No** (`OPEN-001`, `OPEN-003`, `OPEN-004`, `OPEN-007`, `OPEN-011`, `OPEN-012`, `OPEN-013`, `OPEN-014`, `OPEN-015`).
- Material prerequisites resolve to usable records with adequate status: **partly** (source documentation is usable; contracts/environments pending).
- Ownership, handoff, exception and escalation rules: **defined** in this file and AGENTS.md.

Assessment: **Blocked** for INC-1. What would unblock it: owner decisions on the nine blocking questions (or an explicitly recorded narrower scope that excludes the affected behavior), plus the legal/privacy, hosting and retention basis needed for launch. The bootstrap prerequisite MS-1/MS-2 is well specified but **Blocked on environment prerequisites**: Rust 1.100.1, Node 26, Java 21, Android SDK/adb, Docker and `just` are present; `pnpm` is missing and the Gradle version is unverified. Installing pnpm (or enabling corepack) is an environment action outside this specification's authority. Readiness does not authorize implementation.

| Gate or authority | Responsible assessor / decision-maker | Required basis | Actual state / source / date / scope |
| --- | --- | --- | --- |
| Specification reviewed / accepted | Owner, with reviewer | Review findings resolved or recorded; actual acceptance by owner | Not accepted. Draft only, 2026-12-15. |
| Increment ready | Owner/assessor | Checklist above | INC-1 `Blocked`; MS-1/MS-2 `Blocked` on pnpm/Gradle prerequisites |
| Implementation / spending / external actions authorized | Owner | Actual request or policy and limits | Not authorized for INC-1 implementation. This request authorized specification/setup work only. |
| Task done / integration eligible | Technical lead | Applicable checks, review, documentation | Not assessed - no implementation |
| Release authorized | Owner | Release evidence and operational readiness | Not authorized |
| Launch or public availability authorized | Owner | Docs, support, training, communications, pricing, legal, analytics, on-call | Not authorized |
| Post-release outcome evaluated | Owner | Observation window and evidence | Not applicable yet |

## Specification review record

- **Review kind:** author review in the drafting session (not independent). Revision 0.1.0, 2026-12-15, all five pillars.
- **Representative journey reconstructed from the saved artifacts:** a Brazilian backend professional registers and verifies e-mail (REQ-001/003, FEAT-002), publishes a profile with availability set to private-by-default (REQ-005/008, FEAT-003), a verified recruiter finds the public projection through search (REQ-014/018, FEAT-001), sends a contextual request (REQ-021, FEAT-005), and the professional accepts and replies (REQ-022/023). Consequential failure: after a decline or block, the sender cannot continue messaging (AC-028). Boundary: private e-mail/telephone never appear in public HTML/API/cache/logs (INV-001, AC-006). The path is supported by PRODUCT records; its implementation contracts are proposed in PROJECT; operating dependencies are in PRODUCTION; all checks are planned in PROOF; work is sequenced in PROCESS.
- **Findings and dispositions:**
  - `F-01` Broken cross-reference from PRODUCT to a non-existent PROJECT heading. Consequence: reader cannot find the data contract. Disposition: **Fixed and rechecked** (link now targets `#data-design`).
  - `F-02` Inconsistent `OPEN-*` references in PRODUCT (uploads, vacancy policy, prompt logging). Consequence: wrong decision owner. Disposition: **Fixed and rechecked** (aligned to the consolidated OPEN list).
  - `F-03` Nine blocking decisions remain unapproved (`OPEN-001/003/004/007/011/012/013/014/015`). Consequence: implementer would have to guess auth, contact, visibility, indexing, disclosure, retention, support, legal or hosting behavior. Disposition: **Pending decision**, owner.
  - `F-04` Notification/outbox idempotency is described at principle level, not as an approved contract. Consequence: duplicate or lost external effects if implemented naively. Disposition: **Deferred to MS-3** contract design with tests (CHECK-C1/CHECK-O1).
  - `F-05` Android state-consistency acceptance depends on the unresolved launch parity (`OPEN-010`). Consequence: AC-014 could be claimed without a real Android journey. Disposition: **Pending decision**; until resolved, Android parity claims stay unverified.
  - `F-06` No executable build/test commands exist because no code exists. Consequence: PROOF cannot contain executed evidence. Disposition: **Expected for greenfield**; commands are created in MS-1/MS-3 and evidence remains `Unverified`.
  - `F-07` An independent `factory-spec` review was requested and returned on 2026-12-15 (read-only, no code/test execution, source documents not re-read). Disposition: **Completed**; findings `F-08`..`F-15` below.
  - `F-08` Independent finding: scoped third-party visibility was undesigned. Disposition: **Fixed and rechecked** - PROJECT now has a visibility/disclosure matrix with trust levels; exact scopes remain `OPEN-004`/`OPEN-011`.
  - `F-09` Independent finding: cache window contradiction (immediate withdrawal vs an unapproved window). Disposition: **Fixed and rechecked** - origin is immediate, public cached copies are bounded (proposed <=5 min) with fail-closed behavior (`INV-003`, `DEC-028`); the value stays `OPEN-012`.
  - `F-10` Independent finding: moderation clearance undefined. Disposition: **Fixed as a proposal** - `INV-002`, `DEC-027` define post-moderation with risk-based holds; capacity/SLA stay `OPEN-013`.
  - `F-11` Independent finding: undefined references (`JRN-*`, `AC-012/013/017`, check IDs). Disposition: **Fixed and rechecked** - JRN-001..012 table, FEAT-011 with AC-012/013, operational AC-017/018 in PRODUCTION, freshness renamed AC-052, check-family table in PROOF.
  - `F-12` Independent finding: blocking-set inconsistency across files. Disposition: **Fixed and rechecked** - the nine blocking OPEN IDs are aligned in `change.md`, `product.md` and this file.
  - `F-13` Independent finding: post-acceptance messaging lifecycle unstated. Disposition: **Fixed and rechecked** - FEAT-005 and AC-028 now cover block/report after acceptance, terminal block, report review and re-send limits.
  - `F-14` Independent non-blocking findings (AC-023 wording, REQ-012 proof row, AC-006 cache coverage, check IDs, AC-045 ownership, AC-014 false pass, REQ-013 vs OPEN-007, recruiter verification vs contact). Disposition: **Fixed** where edited in this revision (AC-023, AC-006, check table, AC-045 moved to FEAT-008, AC-014, REQ-013, REQ-018, REQ-012 row); the taxonomy of exact filters remains pending.
  - `F-15` Independent finding: MS-1/MS-2 was called Ready without environment proof. Disposition: **Fixed and rechecked** - readiness is now `Blocked` on missing pnpm and unverified Gradle, pending owner environment action.
  - `F-16` Monorepo structure/configuration bootstrap (2026-12-15): folders, root workspace configs, lockfiles, `justfile`, editorconfig, CI structure skeleton and per-app/domain `AGENTS.md` were created from the architecture bootstraps; no application code was implemented. Verification executed: structure validator, `just check`, Cargo metadata/lockfile, pnpm lockfile resolution (9 workspace projects). Disposition: **Stage A done; compiling apps pending** user stories/entity model and the blocking OPEN decisions. Record: `docs/development/monorepo-bootstrap.md`.
  - `F-17` Full-artifact review before initial publication (2026-12-15): README still claimed a private project while the GitHub repository is public, and did not link the existing CONTRIBUTING/SECURITY/CODE_OF_CONDUCT records; a personal `.vscode/settings.json` was untracked and would be published; an empty Android Gradle wrapper directory implied a wrapper that does not exist; reserved branding illustrations were unexplained. Disposition: **Fixed** (README wording and links, `.vscode/` ignored, wrapper placeholder removed, brand guidelines updated). Owner then confirmed publishing everything (`022f3b8`); the source-document publication question is resolved.
  - `F-18` Post-publication synchronization review (2026-12-15): `project.md` still summarized `DEC-022` as "the README is PT-BR" while the decision covers six root artifacts, and `docs/development/monorepo-bootstrap.md` was missing the "Next sprint prerequisites" heading. Disposition: **Fixed and published** (`0e58242`); remote CI run 49525386154 for that commit concluded `success`.
  - `F-19` Independent `factory-spec` review (2026-12-15, read-only): B1 nine owner decisions remain open (owner); B2 send-vs-visibility levels clarified in FEAT-005/matrix wording (L1+L2 to send, OPEN-011 level for scoped visibility); B3 first slice defined (API + one client-safe crate + Web journey; other platforms when a sprint assigns a real consumer); B4 published/working-tree divergence resolved by `0e58242`; B5 environment prerequisites remain (global pnpm, Gradle wrapper) with `just bootstrap` now documented as report-only; N1–N5 fixed (DEC range 001..029, FEAT-001..011, active-change decision links, contribution wording, private vulnerability channel, planned status in crate-domain AGENTS, lesson LL-001). Readiness remains `Blocked` for INC-1.
- **Already coherent:** the free/paid boundary; backend authority; private-data invariants; single-monorepo decision; service intake/consent separation; the distinction between document acceptance, readiness, verification and release.
- **Coverage limits:** the author cannot claim independence; no linked contract, code, test or deployment exists to inspect; legal/privacy applicability is unverified; the review checks the written specification, not the future software.

## Tasks

- [ ] `TASK-001` Resolve blocking owner decisions (`OPEN-001`, `OPEN-003`, `OPEN-004`, `OPEN-007`, `OPEN-011`, `OPEN-012`, `OPEN-013`, `OPEN-014`, `OPEN-015`) or approve a narrower INC-1 scope. Owner. No dependency. Completion: decisions recorded with authority and date in `project.md`.
- [ ] `TASK-002` Independent specification review and findings disposition. Reviewer/orchestrator. Depends on TASK-001 (or reviews before decisions to inform them). Completion: review record in PROCESS with affected IDs.
- [ ] `TASK-003` Bootstrap monorepo. Stage A (structure/configuration: folders, root Cargo/pnpm/Turbo configs, lockfiles, toolchains, `justfile`, editorconfig, CI skeleton, root + per-app/domain `AGENTS.md`) is done — see `docs/development/monorepo-bootstrap.md`. Stage B first slice (API skeleton + one client-safe crate with a real consumer + Web vertical journey) remains pending after owner-approved user stories/entity model; Android/Desktop/extension/MCP scaffolds follow only when a sprint assigns them a real consumer/use case. Implementer. Depends on TASK-002 for full scope; Stage B completion requires builds/checks on the slice platforms with unavailable platforms reported. Global pnpm and the Gradle wrapper are still prerequisites.
- [ ] `TASK-004` Data dictionary, data classification, privacy model and threat model. Security/technical owner. Depends on TASK-001 (privacy scopes). Completion: reviewed artifacts linked in PROJECT/PRODUCTION.
- [ ] `TASK-005` OpenAPI contract, error envelope, taxonomy model and generated TS client. API owner. Depends on TASK-004. Completion: validated contract + drift check.
- [ ] `TASK-006` Rust API skeleton: Axum health/readiness, SQLx/SQLite migrations, config, structured logs, session middleware. Depends on TASK-003/005. Completion: integration tests and migration from empty.
- [ ] `TASK-007` Identity: registration, verification, login, recovery, sessions, roles, export/deletion request. Depends on TASK-006. Completion: auth tests and rate limits.
- [ ] `TASK-008` Profile lifecycle: private/public projection, field classification, visibility scopes, availability, preferences, freshness. Depends on TASK-007. Completion: leak tests and publication state tests.
- [ ] `TASK-009` Search/directory projections with SQLite FTS5 spike. Depends on TASK-008. Completion: representative query quality and no private leakage.
- [ ] `TASK-010` Next.js localized public site: home, directory, profile, company pages, legal pages, metadata/SEO, accessibility foundation. Depends on TASK-005/009. Completion: Playwright public journeys in six locales.
- [ ] `TASK-011` Professional dashboard: profile editor, preview, privacy, contact inbox, settings. Depends on TASK-008. Completion: component + E2E tests.
- [ ] `TASK-012` Moderation, verification and audit admin baseline. Depends on TASK-008. Completion: RBAC/IDOR/audit tests.
- [ ] `TASK-013` Company pages, following, interest, contact request, basic messaging, service intake and internal engagement records. Depends on TASK-008/012. Completion: state-machine, consent and isolation tests.
- [ ] `TASK-014` Android foundation: auth, profile, visibility, directory, public profile, resources; scope per `OPEN-010`. Depends on TASK-005/008/009. Completion: device/emulator tests for included journeys.
- [ ] `TASK-015` Cross-client consistency checks Web/Android through the real backend. Depends on TASK-011/014. Completion: same domain outcomes for supported journeys.
- [ ] `TASK-016` SEO, sitemaps, hreflang, cache tags and invalidation after publication/privacy/moderation changes. Depends on TASK-010. Completion: crawl + invalidation tests.
- [ ] `TASK-017` Docker packaging, persistent SQLite volume, backup/restore drill and staging deployment. Depends on TASK-006/010. Completion: compose smoke test + restore evidence.
- [ ] `TASK-018` Security, privacy, accessibility and recovery verification (independent where possible). Depends on TASK-007..017. Completion: revision-bound report, no unresolved S1/S2.
- [ ] `TASK-019` Performance/capacity baseline (API, search, Web, SQLite contention, Android startup if included). Depends on TASK-009/010/014. Completion: recorded workload and results with limits.
- [ ] `TASK-020` Shared-Rust proof and multiplatform checks: one client-safe crate consumed natively, by WASM and by UniFFI; Desktop/extension/MCP compile and bounded checks; integration cost measured. Depends on TASK-003. Completion: `CHECK-P1`, `CHECK-P6`, benchmark record.
- [ ] `TASK-021` AI career resources (bounded): disclosure, quotas, grounding, failure states, cost telemetry, no auto-send. Depends on TASK-007 and `OPEN-020`. Completion: evaluation cases and abuse tests.
- [ ] `TASK-022` Staging end-to-end rehearsal: migrations, backup/restore, rollback/forward recovery, incident drill, six-locale smoke. Depends on TASK-017/018. Completion: operational evidence.
- [ ] `TASK-023` Pilot with professionals, recruiters and companies; validation sessions. Depends on TASK-022. Completion: VAL-001/VAL-003/VAL-004 records with participants and limitations.
- [ ] `TASK-024` Owner acceptance, baseline consolidation, archive and authorized delivery. Depends on TASK-018/022/023. Completion: G5/G6 records; commit/push only with authority.

Task status stays here. `proof.md` owns revision-bound results. No task is done because a file exists or an agent says so.

## Agent responsibilities and authority

| Role | Responsibilities | Permitted actions | Limits |
| --- | --- | --- | --- |
| Orchestrator/main session | Coordinate the change, own PROCESS, reconcile, record lessons, delegate | Read/write specification records; invoke roles | Cannot approve own work as owner acceptance; cannot deploy |
| `factory-spec` | Review the governing contract and acceptance criteria before implementation | Read-only specification analysis, propose findings | No edits to project instructions; no self-approval |
| `factory-implementer` | Implement one bounded, verifiable change | Edit assigned paths, run checks | Only within the task and change contract; no publication |
| `factory-verifier` | Verify criteria and report evidence | Read/run checks, write evidence in the run record | Does not change source or acceptance criteria |
| `factory-reviewer` | Independent review of implementation against requirements and evidence | Read-only review, findings | Findings do not authorize fixes; cannot approve business risk |
| `factory-shipper` | Review and deliver an authorized Git commit/push | git-ship within the requested scope | Never merges, deploys or rewrites history |
| `factory-retrospective` | Assess a run and propose evidence-backed improvements | Read-only analysis, candidates | Does not rewrite skills or the lessons record |
| Product owner | Decide product/commercial/privacy scope, accept results, authorize release/launch | All authority within law and policy | Must not waive non-waivable obligations without the responsible authority |

Agents may not change their own definitions, permissions or governance without explicit developer authorization; may not promote a Proposed decision to Accepted; may not mark product acceptance; may not spend money or deploy without authority. Automation runs are bounded by task scope, retry limits and stop conditions; on interruption, save state and reconcile external effects before retrying.

## Context, skills, and change control

- **Installed PentaPRO skills:** `.agents/skills/` (27 skills). Primary owners used: `penta-pro`, `setup-pentapro`, `software-factory`, `software-delivery`, `peer-review`, `cybersec`, `production-operations`, `git-ship`, `technical-research`, `http-api`, `mcp-server`, `behavior-testing`, `ui-design-web/android/terminal`.
- **Host:** OpenCode. Factory roles are project-local at `.opencode/agents/factory-*.md`.
- **Instructions:** `AGENTS.md` is the primary project instruction source; per-app/per-crate `AGENTS.md` may add local rules.
- **Git/CI conventions:** remote `github.com/techdirbr/techdir.com.br`; branch name, PR policy and CI are `Pending`. No assumed universal workflow. `gh` CLI is available and authenticated in the environment (verified 2026-12-15), but no issue/PR was created.
- **Source reconciliation:** the two-repository `develop-your-directory` plan in `docs/techdir-responses.md` is superseded by the TechDir First single-monorepo instruction (`DEC-001`); the DevDir brand/➗ marker/web+Android-only scope are superseded (`DEC-026`); the legacy `AGENTS.log` mandate is not adopted pending owner decision (`DEC-021`, `OPEN-022`).
- **Change control:** every material change gets an active-change record. Before multi-file consolidation, record source revision, owner, intended files and pending reconciliation. Reconcile accepted content into the baseline only after explicit owner acceptance. Preserve unrelated edits and history; never overwrite an archive collision.
- **Documentation debt:** no ADR registry, threat model, runbooks or test evidence exist yet; their owners and gates are recorded rather than marked complete.

### Project rules and amendments

1. **PentaPRO is the governing method** for this project. Specifications live in `pentapro/`; active work in `pentapro/changes/<name>/`; root pillars consolidate only after acceptance.
2. **English artifacts, six PT-BR root artifacts.** Development, code, identifiers and architecture artifacts are English. `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `THIRD_PARTY_NOTICES.md` and `LICENSE` are kept PT-BR (`DEC-022`); in `LICENSE` the canonical MIT English text prevails.
3. **Backend authority.** Authentication, authorization, protected data and privileged operations are decided by the backend (`DEC-002`).
4. **Privacy by default.** Private contact data never appears in public surfaces; non-public candidate data requires scoped consent (`INV-001`, `INV-005`).
5. **No premature generality.** No white-label, multi-tenancy, plugin marketplace or generic directory framework without a demonstrated TechDir need (`NG-001`..`NG-003`).
6. **No mandatory prompt logging** unless the owner adopts it with privacy safeguards (`DEC-021`, `OPEN-022`). This is a conflict with the legacy business-plan governance text, recorded rather than silently applied.
7. **No invented commercial facts.** Prices, fees, revenue, funding and market claims stay `Pending` until validated (`OPEN-002`).
8. **Evidence over claims.** Tests not executed are `Unverified`; a passing build is not product acceptance; a specification is not implementation authority.

## Next action

Owner reviews this five-pillar draft and resolves at least `OPEN-001`, `OPEN-003`, `OPEN-004`, `OPEN-007`, `OPEN-011`, `OPEN-012`, `OPEN-013`, `OPEN-014` and `OPEN-015` (or approves a narrower INC-1 scope). Then: independent specification review, owner acceptance, and separately any authorization to start MS-1 bootstrap.
