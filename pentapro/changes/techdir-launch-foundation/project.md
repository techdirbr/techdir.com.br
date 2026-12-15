# PROJECT · Change

Baseline: greenfield. No accepted PROJECT baseline exists; `pentapro/project/` holds Pending scaffolds. The architecture bootstrap `[ARCH]`, the legacy DevDir specification `[SPEC]` and the conversation record `[CONV]` are inputs. Decisions below are `Proposed` unless they follow directly from an owner instruction or confirmed source.

## Delivery boundaries and resources

- **Current release:** `INC-1` launch foundation. The smallest useful outcome is a localized public network where a professional publishes a privacy-controlled profile, a company maintains a page and relationship, and a consented contact can happen - backed by the Rust API and a proven shared-Rust integration. Android/Desktop/extension/MCP expand behind this gate; the monorepo bootstrap proves they compile and consume shared crates.
- **Milestones (derived from `[ARCH]` stages and `[BIZ]` 90-day plan):**

| ID | Milestone | Deliverables | Exit evidence |
| --- | --- | --- | --- |
| MS-0 | Specification and owner decisions | This five-pillar change reviewed; blocking decisions resolved or explicitly accepted | PROCESS gate G1 |
| MS-1 | Monorepo bootstrap | Cargo/pnpm workspaces, toolchains, CI skeleton, AGENTS.md (Stage A done). Stage B first slice: API skeleton + one client-safe crate with a real consumer + Web vertical journey. Android/Desktop/extension/MCP get compiling scaffolds only when a sprint assigns them a real consumer/use case. | Builds/checks for the slice platforms; others explicitly deferred |
| MS-2 | Shared-Rust proof | One client-safe crate consumed natively, via WASM and via UniFFI; measured integration cost | `CHECK-P1`, benchmark record |
| MS-3 | API and persistence | Axum health, SQLx/SQLite migrations, auth/session, OpenAPI, TS client, logs | Contract and persistence checks |
| MS-4 | Vertical product journey | Profile lifecycle + public directory + privacy controls + company page/follow/interest + contact request | End-to-end staging demo |
| MS-5 | Launch preparation | Moderation, service intake, backups, security/privacy review, monitoring, support, legal documents | G4 release readiness |
| MS-6 | Controlled launch | Staging validated, owner acceptance, production deployment authorized | G5/G6 |
| MS-7 | Expansion | Android parity, chat/sync, Desktop/extension if justified, MCP, matching, recruitment operations | Per-increment gates |

- **Resources and budget:** the owner is the only named human role; AI agents are execution capacity, not decision makers. No budget, funding, price or revenue projection exists in the source documents, and none is invented here. Hosting, tooling, AI-provider and legal costs are `Pending` (`OPEN-015`, `OPEN-020`). Knowledge concentration on the owner is a material delivery risk.
- **Decision rights:** product priorities, free/paid boundary, privacy/contact policy, commercial terms and acceptance belong to the product owner. Routine reversible technical choices are delegated to the implementing agent within this specification. Deployment, merge, external publication and spending keep their own authority. Security/privacy review cannot be self-approved.
- **Trade-offs:** launch speed over speculative platform generality; architectural boundaries over empty scaffolding; privacy and consent over growth hacks; web-first product evidence over premature native parity; one repo and one product over the two-repository framework plan.
- **Estimation basis:** no schedule or cost commitment exists. The 90-day plan is a planning hypothesis with six 15-day blocks, not a commitment.

| Dependency ID / deliverable | Provider / accountable owner | Consumer / affected requirement | Needed-by condition / commitment evidence | Fallback and escalation |
| --- | --- | --- | --- | --- |
| DEP-001 Rust stable toolchain + Cargo | Owner/implementer | All Rust crates and apps | MS-1 | Pin in `rust-toolchain.toml`; report unavailable target |
| DEP-002 Node.js LTS + pnpm | Owner/implementer | Web, extension, TS packages | MS-1 | Pin in `packageManager`; do not substitute silently |
| DEP-003 Android SDK/JDK/Gradle | Owner/implementer | Android app and UniFFI proof | MS-2 | Mark Android check unavailable; do not fake parity |
| DEP-004 Hosting/provider for staging/production | Owner | API/Web deployment, backups | MS-5 | Single-host Docker proposal (`OPEN-015`); no production claim without it |
| DEP-005 Transactional e-mail provider | Owner | Verification, recovery, notifications | MS-3 | Provider adapter; console adapter only in local dev |
| DEP-006 AI model provider (optional) | Owner | Career resources | INC-3 | Feature disabled with clear state if unavailable |
| DEP-007 Legal/privacy advice | Owner | LGPD, contracts, international services | MS-5 | Mark legal review unperformed; do not claim compliance |
| DEP-008 Pilot companies/recruiters | Owner | Service validation and paid pilots | Post-launch | No revenue claim without contracts |
| DEP-009 Design/brand assets | Owner/designer | Web/Android/desktop/extension | MS-4 | Use neutral placeholder tokens not a fabricated brand |

## Risks, assumptions, and open decisions

| ID / kind | Statement / source | Impact / affected IDs / blocking condition | Owner | Resolution, validation, or mitigation | Needed by / status |
| --- | --- | --- | --- | --- | --- |
| ASM-001 / assumption | Brazilian IT professionals will maintain profiles if discovery and tools are useful. | REQ-005, MET-001/004/006; blocks product-market claims, not bootstrap | Owner | Interviews + pilot; freshness reminders | MS-4 / unvalidated |
| ASM-002 / assumption | Companies will pay for sourcing/specialist recruitment. | Revenue services, MET-003/005/012 | Owner | Paid pilots, not hypothetical answers | Post-launch / unvalidated |
| ASM-003 / assumption | SQLite on one host is adequate initially. | NFR-007/008/012, RISK-004 | Technical owner | Load and restore tests; PostgreSQL trigger documented | MS-5 / unproven at scale |
| ASM-004 / assumption | Six locales can be maintained at launch quality. | REQ-042, NFR-004, MET-011 | Owner | Translation completeness checks and review | MS-4 / quality unproven |
| ASM-005 / assumption | Shared Rust in WASM/UniFFI pays its integration cost. | NFR-016/017 | Technical owner | MS-2 proof and measurements; fallback to TS/Kotlin for UI-heavy logic | MS-2 / to measure |
| ASM-006 / assumption | Iced is viable for Desktop. | Desktop scope | Technical owner | Compile/UX proof; Desktop does not block launch | MS-7 / unproven |
| RISK-001 / risk | Two-sided network lacks density. | All product METs; launch value | Owner | Narrow specialty pilot, anchor partners, relationships-not-registrations | High likelihood / high impact |
| RISK-002 / risk | Networking degrades into spam or harassment. | FEAT-005, MET-009 | Trust owner | Contextual requests, quotas, blocks, reports, moderation, audit | High / high |
| RISK-003 / risk | Private contact or availability leaks through API, cache, HTML, logs or errors. | INV-001, NFR-003, AC-006/009/031 | Technical + privacy owner | Dedicated public DTOs, leakage tests, cache policy, threat model | Medium / critical |
| RISK-004 / risk | SQLite write contention or single-host failure limits growth. | NFR-007/008/012 | Technical owner | Single writer design, WAL, metrics, tested restore, PostgreSQL ADR trigger | Medium / high |
| RISK-005 / risk | AI usage cost makes free resources unsustainable. | REQ-030, MET-010 | Owner | Quotas, ceilings, provider adapter, cost telemetry, disable switch | Medium / medium |
| RISK-006 / risk | AI invents candidate experience or misleads. | REQ-030 | Product owner | Grounding, user review, no auto-send, tests for fabricated claims | Medium / high |
| RISK-007 / risk | Translation harms professional presentation. | REQ-042, MET-011 | Localization owner | Human review, language labels, fallbacks |
| RISK-008 / risk | Profiles become stale. | MET-006 | Product owner | Freshness indicator, reminders, revalidation |
| RISK-009 / risk | International recruitment or outsourcing creates legal/tax exposure. | Services, OPEN-014 | Owner + counsel | Country-by-country review; outsourcing deferred |
| RISK-010 / risk | Search or matching discriminates or unfairly excludes. | FEAT-001/008, REQ-047 | Product + security owner | Job-related criteria, bias evaluation, human oversight, explainability |
| RISK-011 / risk | Scraping and enumeration. | Public directory | Technical owner | Rate limits, bot controls, no private data, monitoring |
| RISK-012 / risk | Provider outage (email, AI, hosting) interrupts features. | All integrations | Technical owner | Adapters, graceful degradation, alerts, retry/idempotency |
| RISK-013 / risk | Candidate data shared with a client without valid authorization. | INV-005, REQ-034 | Privacy owner | Scoped consent, disclosure matrix, audit, access tests |
| RISK-014 / risk | Recruitment operations do not scale or stay profitable. | MET-012 | Operations owner | Playbooks, capacity metrics, margin review |
| RISK-015 / risk | Recruiter/company verification is weak or spoofed. | REQ-018/040 | Trust owner | Domain/affiliation evidence, badge scope, reporting |
| RISK-016 / risk | A job search is inferred by a current employer. | REQ-008, OPEN-004 | Product owner | Private-by-default posture, no precise public signal, leak tests |
| RISK-017 / risk | Free network is mistaken for unlimited free recruitment labor. | REQ-035 | Owner | Clear free/paid separation in UX and terms |
| RISK-018 / risk | OpenAPI/client drift breaks clients. | NFR-013 | Technical owner | Generated clients, CI drift/breaking-change checks |
| OPEN-001 / question | Initial authentication method: password, OAuth/OIDC, passkeys or combination? | Blocks identity implementation and security design | Owner + technical lead | Proposed from `[SPEC]`: e-mail+password (Argon2id), verified e-mail, opaque server-side sessions, secure HttpOnly cookies for web, platform secure storage for mobile/desktop. OAuth/passkeys as later additions. | Before MS-3 / blocking |
| OPEN-002 / question | Commercial fee model, pricing, guarantees/replacement? | Blocks commercial commitments, not the free network | Owner | Test success fee, fixed project, retained, hybrid, RPO-lite in pilots; publish nothing unapproved | Before paid services |
| OPEN-003 / question | First-contact/messaging policy: request-first or verified recruiter direct message? Quotas and cooldowns? | Blocks messaging implementation and abuse model | Owner | Proposed: contextual request must be accepted before conversation; candidate may initiate; conservative quotas | Before MS-4 / blocking |
| OPEN-004 / question | Exact visibility scopes, mandatory profile fields, availability taxonomy defaults? | Blocks privacy UI and public projection | Owner | Proposed: minimal required profile; private by default; scopes self / verified recruiters / public coarse indicator | Before MS-4 / blocking |
| OPEN-005 / question | Default locale and translation policy? | Affects routing, SEO, content ownership | Owner | Proposed: `pt-BR` default for Brazil with English discovery, browser suggestion; six locales supported; original-language profile content labeled | Before MS-4 |
| OPEN-006 / question | Is SQLite FTS5 sufficient for launch search? | Search architecture | Technical owner | Spike with representative data before adding external search | MS-3 |
| OPEN-007 / question | Are public profiles indexable by default (opt-in/opt-out)? | SEO and privacy | Owner | Proposed: public profiles indexable when the professional publishes them publicly; hidden/unpublished `noindex`; clear preview | Before MS-4 |
| OPEN-008 / question | Profile photos and résumé uploads in launch? | Media scope, storage, moderation | Owner | Proposed: start with links + structured profile; defer uploads | MS-3 |
| OPEN-009 / question | Accessibility target and test scope? | NFR-009 | Owner | Proposed: WCAG 2.2 AA for core web journeys; Android platform conventions |
| OPEN-010 / question | Android launch parity and timing? | REQ-043 | Owner | Proposed: compile + shared-binding proof in INC-1; candidate auth/profile/directory parity when mobile evidence justifies; recruiter/admin web-first |
| OPEN-011 / question | Verification levels, disclosure matrix, recruiter identity evidence? | REQ-018/034/040 | Owner + privacy | Proposed: e-mail > company domain > identity/affiliation; per-engagement scoped consent; no blanket access |
| OPEN-012 / question | Retention periods (messages, applications, notes, audit, AI), RPO/RTO? | NFR-008, NFR-015 | Owner + privacy | Proposed: minimal retention by purpose, documented legal holds, encrypted off-site backups; values need approval |
| OPEN-013 / question | Observability, support hours and moderation/response SLA? | Launch readiness | Owner | Propose realistic published expectations; measure |
| OPEN-014 / question | LGPD/legal review, contracts, cross-border and outsourcing boundaries? | Commercial launch | Owner + counsel | Qualified review before commercial operation; outsourcing deferred |
| OPEN-015 / question | Hosting, production topology, budget? | Deployment | Owner | Proposed: single host, Docker Compose, reverse proxy/TLS, persistent local volume; no HA claim |
| OPEN-016 / question | Vacancy publication policy and anti-spam limits? | FEAT-008 | Owner | Fair-use policy, moderation, structured fields |
| OPEN-017 / question | Matching model and explainability? | REQ-047 | Technical owner | Later increment; document criteria and bias evaluation |
| OPEN-018 / question | Chat E2EE? | Chat roadmap | Owner + security | Separate ADR with threat model; do not improvise crypto |
| OPEN-019 / question | App distribution/update strategy? | Desktop/Android/extension | Owner | Deferred until those clients are launch candidates |
| OPEN-020 / question | AI provider, quotas, cost ceiling, data-processing terms? | REQ-030 | Owner | Provider adapter; no training on content; per-user caps |
| OPEN-021 / question | Desktop OS/architecture and browser support matrix? | NFR-001 | Owner | Deferred for Desktop; Web browser matrix required at launch |
| OPEN-022 / question | Adopt the legacy mandatory `AGENTS.log` prompt logging? | Process/privacy | Owner | Proposed: not adopted; PentaPRO guidance opposes mandatory logging, and prompts may contain personal data. If adopted, define retention/redaction/access first. |

## Solution architecture and technology

### System context

```text
Web (Next.js/TS)   Android (Kotlin/Compose)   Desktop (Rust/Iced)   Extension (WXT/TS)
        |                  |                        |                     |
        | WASM             | UniFFI                 | native Rust         | WASM
        v                  v                        v                     v
                 SHARED RUST CORE (client-safe crates + bindings)
                 domain models, use cases, validation, contracts, sync, chat
                                   |
                          HTTPS REST / WebSocket (OpenAPI contract)
                                   v
        BACKEND (Rust/Axum modular monolith) -- application services, authn/authz,
        persistence (SQLite), jobs/outbox, MCP server (rmcp, same services)
                                   |
                     SQLite / file storage / external providers
```

The server is the final authority for permissions, private data and official operations. Clients validate for UX but never substitute server authorization. [ARCH]

### Monorepo layout (target structure from `[ARCH]`)

```text
apps/{web,android,desktop,browser-extension,api,mcp-server}
crates/foundation/*      identity, account, profile, organization, authorization, notification, media, privacy, consent, audit
crates/professional/*    talent, career, skills-taxonomy, availability, relationship, endorsement, community, activity
crates/recruitment/*     opportunity, application, matching, talent-pool, recruitment, assessment, scheduling, hiring, recruiter-crm
crates/intelligence/*    search, recommendation, ranking, geolocation, analytics
crates/trust/*           trust, verification, moderation, fraud-detection
crates/communication/*   chat-core, chat-protocol, chat-transport, chat-storage, messaging
crates/infrastructure/*  api-client, websocket, sync, offline, cache, config, feature-flags, i18n, telemetry, crypto
crates/server/*          application, persistence-sqlite, auth-adapter, jobs, server-config
crates/bindings/*        techdir-wasm, techdir-uniffi, chat-wasm, chat-uniffi
packages/{api-client-ts,api-contracts,design-tokens,ui-web,config-typescript,config-eslint}
branding/ docs/ infrastructure/ scripts/ .agents/ .github/
Cargo.toml rust-toolchain.toml rustfmt.toml clippy.toml package.json pnpm-workspace.yaml turbo.json justfile ...
```

Crate grouping is a target taxonomy, not a mandate to create empty crates: create only crates with a real boundary or consumer. [ARCH]

### Application stack

| App | Stack | Notes |
| --- | --- | --- |
| Web | Next.js App Router + React + TypeScript; Tailwind + shadcn/ui proposal; `next-intl` proposal; pnpm | SSR/SSG/ISR by route class; Server Components by default; public pages server-rendered; no private data in public cache |
| API | Rust stable + Tokio + Axum; SQLx + SQLite; Serde; Utoipa OpenAPI; tracing | Modular monolith; thin HTTP handlers; domain/application/infrastructure separation |
| Android | Kotlin + Jetpack Compose + Material 3; ViewModel/StateFlow; Coroutines; Koin or Hilt (choice pending); Retrofit or Ktor (choice pending); Room only for meaningful offline | Consumes UniFFI bindings; same backend rules |
| Desktop | Rust + Iced | Must prove viability; does not block launch |
| Extension | WXT + React + TypeScript (Manifest V3) | Least-privilege permissions; no embedded secrets; consumes WASM |
| MCP server | Rust + `rmcp` | Exposes the same application services; per-user/client scopes; never bypasses API security |

### Crate categories and dependency direction

1. **Client-safe/shared:** domain rules and models usable by client and server; must not depend on database, secrets, unrestricted filesystem or privileged APIs.
2. **Server-only:** persistence, definitive authorization, private integrations, jobs and admin operations.
3. **Bindings/adapters:** WASM, UniFFI and platform composition.

`client-safe -/-> server-only` is enforced by workspace dependencies and target builds (`NFR-016`). Domain crates must not depend on UI frameworks, SQLite or platform adapters. `chat` must not depend on `recruitment`; `matching` may consume contracts but not control foreign repositories. [ARCH]

### Modular monolith

One API process and one deployable initially: domain modules, application services with explicit interfaces, centralized transactions/persistence, internal events for integration. Microservices, Kafka, Kubernetes and multiple databases are explicitly deferred until measured operational need. [ARCH]

### Contracts

- **HTTP:** OpenAPI is canonical, generated from Rust with Utoipa into `packages/api-contracts/`; TS and Kotlin clients are generated/validated, never hand-maintained duplicates (`DEC-007`, NFR-013).
- **Events:** versioned WebSocket event names, payloads, auth, per-channel authorization, heartbeat, reconnect, cursor/sequence, dedup, payload limits and disconnect behavior; evaluate AsyncAPI, otherwise versioned schema + contract tests.
- **Errors/idempotency:** stable machine code, safe localized message key, correlation ID, retryable classification, idempotency keys for repeatable side effects, cursor pagination for changing lists.
- **Chat:** `chat-protocol` owns versioned DTOs/commands/events; REST for history/recovery, WebSocket for real time, push for offline; one primary send channel; client-generated or idempotent message IDs; local outbox/dedup; server authorizes per conversation.

### Visibility and disclosure matrix

Trust levels (scope of a label, never a blanket permission): `L0` anonymous; `L1` account with verified e-mail; `L2` recruiter/company account with disclosed affiliation; `L3` affiliation verified (company domain or equivalent evidence); `L4` person identity verified. `L1` may send a contextual request with disclosed affiliation; the availability scope "verified recruiters" requires the minimum level approved in `OPEN-011` - until then the conservative interpretation is `L3`, and the scope is unavailable rather than widened.

| Data class | Public / anonymous | Recruiter or company (not engaged) | Named client in an authorized engagement | Owner (professional) | Moderator/admin |
| --- | --- | --- | --- | --- | --- |
| Public profile: display name, headline, summary, roles, seniority, skills, experience, languages, candidate links, coarse location | Yes, if profile published publicly | Yes, public projection | Public projection | Yes | Yes |
| Availability exact posture, opportunity preferences, compensation expectation | Only an optional coarse public indicator | Only if the professional selected the recruiter scope and the recruiter meets the required trust level | Only fields the candidate authorized for that client/role | Yes | Only with audited necessity |
| Contact e-mail, telephone, legal name, exact address | Never | Never | Only if explicitly authorized and necessary for the stated purpose; audited | Yes | Only with audited necessity |
| Recruiter notes, lists, shortlist rationale | Never | Workspace only | Client-visible shortlist fields only | No | Audited supervision |
| Consent/authorization records | Never | Never | Evidence that consent exists, not the whole record | Own record summary | Audited |
| Messages | Never | Participants only | Never (unless a delivered artifact is authorized) | Participant | Only under legal/incident procedure |
| Audit/security records | Never | Never | Never | Limited own events | Audited |

The exact scopes and disclosure matrix remain `OPEN-004`/`OPEN-011`; this table is the `Proposed` default that prevents widening by assumption.

### Cache policy

Public projections may be cached with a bounded TTL; authenticated, candidate-specific, recruiter, moderation and admin responses are `private, no-store` by default. Authorization changes take effect at the origin immediately. A priority purge is attempted for publication, unpublishing, visibility tightening, blocking, moderation and public-field edits. Proposed maximum public exposure window after purge request: 5 minutes (`OPEN-012` approves the value). If purge fails, affected routes serve `no-store`/neutral not-found and operators are alerted (`DEC-018`, `DEC-028`). Cache keys include locale, normalized filters, pagination/sort and public data version - never secrets or raw contact data.

### Moderation model

`DEC-027` (Proposed): ordinary profile publication is post-moderated - automated validation first, then reactive review on report or risk signal - while flagged or high-risk content may be held before publication. Companies and vacancies are reviewed before or at publication per policy. Moderation capacity and SLA are `OPEN-013`; the model must not silently become "no moderation" when capacity is missing.

### Data design

- **Storage:** SQLite on a local persistent volume, WAL, foreign keys on, busy timeout with bounded retry, explicit transactions, parameterized statements, conservative pool, integrity checks and tested online backups. Never on a network filesystem; never multiple API replicas writing one WAL database over shared storage. PostgreSQL is evaluated only after measured limits (`ASM-003`, RISK-004). [ARCH][SPEC]
- **Logical entities (initial, illustrative):** accounts/identities/sessions/verification; professional profiles, public projections, translations, links, experiences, education, certifications, languages; skills/roles/seniority/locations taxonomies; availability postures and preferences; organizations, members, recruiter affiliations and verification; follows, interests, talent-community memberships; contact requests, conversations, messages, blocks/reports; consents and disclosures; service offerings, requests, engagements, briefs, scorecards, shortlists, interviews, offers; vacancies and applications; saved lists/notes; moderation cases and appeals; audit events; outbox/jobs; AI usage records; localization content.
- **Invariants:** see PRODUCT `INV-001`..`INV-012`; add transaction boundaries, unique constraints for idempotent external effects, and workspace isolation by design (`AC-045`).
- **Data classification:** public professional projection; internal/workspace-restricted; confidential (private contact, consent, notes, commercial); restricted (credentials, audit, legal hold). Access is by class, purpose and role.

### Security design

Threats: account takeover; private-contact disclosure; profile impersonation; spam/scraping; malicious links/uploads; prompt injection and AI data leakage; admin compromise; IDOR/privilege escalation; cache poisoning; supply-chain compromise.

Controls: Argon2id; opaque server-side sessions with rotation/revocation; HttpOnly/SameSite cookies + CSRF for cookie auth; restrictive CORS; rate limits on auth/recovery/search/inquiry/AI; input validation and payload limits; parameterized SQL; output encoding and no arbitrary HTML; CSP/HSTS/security headers; allowlisted link schemes (`https` by default); uploads validated and scanned if enabled; secrets only via runtime injection; least-privilege admin with audit; dependency/license/image scanning; threat models for auth, messaging, MCP and uploads; DDoS/backups and incident runbooks. No security guarantee is claimed until tested (`NFR-014`).

### Workload and scaling

Initial scale is a single-node monolith. SQLite serializes writes: WAL allows concurrent readers and one writer. Measure write latency, busy/locked errors, WAL growth, database size, backup duration and restore time. Scale triggers: sustained write contention, backup/restore beyond approved RPO/RTO, or availability needs beyond one host. Response options in order: shorter transactions, outbox/batching, read projections, a second process only with a proven coordination design, then a PostgreSQL ADR. No claim that SQLite is adequate at scale without load evidence.

## Decisions

| Decision ID / status | Context / affected requirements | Options and trade-offs | Choice / rationale / consequences | Decision-maker / authority / date | Revisit trigger / supersedes |
| --- | --- | --- | --- | --- | --- |
| DEC-001; Accepted (owner instruction) | Repository strategy for TechDir | (a) Single TechDir monorepo; (b) two repositories: generic DYD framework + TechDir instance | Choose (a) TechDir First: one product, one monorepo, no develop-your-directory work now. Consequence: no generic override/config contract, no second repo; extraction-friendly boundaries only. | Owner, 2026-12-15 (this request; `[ARCH]` v2.0) | Supersedes the two-repository plan in `[CONV]` Part IV and `[SPEC]` package assumptions. Revisit only with concrete demand for DYD. |
| DEC-002; Proposed | All client/server authority | Client-authoritative vs backend-authoritative | Backend authoritative for authn, authz, private data and official operations. Clients pre-validate only. | `[ARCH]` owner direction | If offline mode grows, define sync authority explicitly. |
| DEC-003; Proposed | Deployment of the API | Microservices vs modular monolith | Modular monolith Axum + SQLite. Lowest operational cost; clear module boundaries allow later extraction. | Technical lead (delegated) | Measured scale/team need for a service split. |
| DEC-004; Proposed | Rust reuse | All-Rust vs idiomatic per platform | Share domain logic/contracts in Rust only where it benefits; UI/accessibility/lifecycle stays native. | `[ARCH]` | Integration cost measurement (`ASM-005`). |
| DEC-005; Proposed | Cross-platform bindings | One binding vs per-platform | WASM for Web/extension, UniFFI for Android, native for Desktop; batch FFI calls, keep data in Rust across stages, measure before optimizing. | `[ARCH]` | Per-platform proof failures. |
| DEC-006; Proposed | Primary database | PostgreSQL vs SQLite first | SQLite + SQLx for low ops overhead and single-node launch; WAL and backup discipline. | `[ARCH]`/`[SPEC]` | Write contention/availability/backup evidence (RISK-004). |
| DEC-007; Proposed | HTTP contract | Hand-written schemas vs generated OpenAPI | OpenAPI from Rust (Utoipa) is canonical; generated TS/Kotlin clients; CI validates drift/breaking changes. | `[ARCH]` | Tooling limits on Android generation. |
| DEC-008; Proposed | Realtime events | Ad hoc events vs versioned protocol | Versioned WebSocket events with documented auth, cursors, dedup, heartbeat and reconnect. | `[ARCH]` | AsyncAPI adequacy review. |
| DEC-009; Proposed | Chat design | One channel vs split responsibilities | `chat-core/protocol/transport/storage`; REST history/recovery, WS realtime, push offline; idempotent IDs; outbox; E2EE only by ADR. | `[ARCH]` | E2EE or delivery redesign (`OPEN-018`). |
| DEC-010; Proposed | Web stack | Next.js vs other | Next.js App Router + TS; SSR/SSG/ISR by route; Server Components default. | `[ARCH]`/`[SPEC]` | Framework limits or team preference. |
| DEC-011; Proposed | Android stack | Native Compose vs cross-platform UI | Kotlin + Compose + Material 3; unidirectional state; same backend rules. | `[ARCH]` | Product evidence on mobile usage (`OPEN-010`). |
| DEC-012; Proposed | Desktop stack | Iced vs other Rust UI | Iced with an explicit viability proof; Desktop does not block launch. | `[ARCH]` | Iced experiment fails (`ASM-006`). |
| DEC-013; Proposed | Extension stack | Next.js reuse vs dedicated extension | WXT + React + TS, MV3, least privilege. | `[ARCH]` | Extension scope evidence. |
| DEC-014; Proposed | MCP server | Separate ad hoc surface vs shared services | Rust `rmcp` calling the same application services with per-client scopes and audit. | `[ARCH]` | MCP advanced scope deferred until after launch. |
| DEC-015; Proposed | Workspace tooling | npm/Jest vs pnpm/Vitest | Cargo workspace + pnpm workspace + Turbo orchestration; commit lockfiles; pin toolchains. | `[ARCH]` | Tooling incompatibility. |
| DEC-016; Proposed | Design tokens | Brand-named colors vs semantic tokens | Semantic tokens (`color.background`, `color.action.primary`, ...), generated for platforms; components never consume brand-scale names. | `[ARCH]` | Design-system evolution. |
| DEC-017; Proposed | SQLite topology | One host vs shared storage/multiple writers | Single host/local block volume; one writer; no NFS; replicas only with explicit coordination design. | `[ARCH]`/`[SPEC]` | Scale trigger. |
| DEC-018; Proposed | Caching | Cache everything vs privacy-aware | Public projections only in public caches; authenticated data `private, no-store` by default; invalidation on publication/privacy/moderation changes; fail closed. | `[SPEC]` | Cache incidents or performance evidence. |
| DEC-019; Proposed | Async work | Redis/Kafka vs SQLite jobs | SQLite-backed durable jobs + transactional outbox; idempotent handlers; bounded retry/backoff; dead-letter; metrics. | `[SPEC]` | Measured queue contention/recovery needs. |
| DEC-020; Proposed | Taxonomy | Translated strings as keys vs canonical IDs | Canonical stable IDs; localized labels separate; deprecate/supersede never hard-delete referenced items. | `[SPEC]` | Taxonomy migration needs. |
| DEC-021; Proposed | Prompt logging | Mandatory AGENTS.log vs none | Do not adopt mandatory verbatim prompt logging; it conflicts with PentaPRO guidance and creates privacy/secret exposure. If later required, define redaction, retention and access first. | Owner decision pending (`OPEN-022`) | Never adopt without a privacy review. |
| DEC-022; Accepted (owner instruction) | Artifact language | English artifacts vs Portuguese | Development, code, identifiers and architecture artifacts in English following PentaPRO. Root artifacts maintained in PT-BR: `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `THIRD_PARTY_NOTICES.md` and `LICENSE` (the canonical MIT English text prevails; the PT-BR translation is informative). Product localization remains per locale. | Owner, 2026-12-15 | Add another PT-BR artifact only by explicit owner decision. |
| DEC-023; Proposed | Launch locales | `pt-BR`+`en` only vs six | Six locales are the product requirement from `[BIZ]` plan A and `[SPEC]`; quality review gates each locale. Default locale `OPEN-005`. | Product owner | If quality/capacity cannot sustain six, owner narrows explicitly. |
| DEC-024; Proposed | Android product timing | Android at launch vs foundation now | Monorepo includes Android and proves UniFFI; full launch parity follows product evidence. | Product owner | Mobile usage evidence (`OPEN-010`). |
| DEC-025; Proposed | Public indexing | Private by default vs public-by-choice | Public profiles are indexable only after the professional explicitly publishes publicly; hidden/unpublished are `noindex` with cache purge. | Product/privacy owner | SEO or privacy evidence (`OPEN-007`). |
| DEC-026; Accepted (source determination) | Legacy specification status | Treat DevDir draft as baseline vs input | It is an input that is superseded: never accepted; DevDir brand, ➗ marker and web+Android-only scope are stale. Its methodology and privacy doctrine are reused. | Specification owner | If owner wants explicit ID-level migration, a separate change can map IDs. |
| DEC-027; Proposed | Moderation timing | Prior review of every profile vs post-moderation with risk-based holds | Post-moderation for ordinary profiles, prior review for flagged/high-risk and for companies/vacancies per policy; capacity tracked. Owner approval via `OPEN-013`. | Product owner | Abuse or capacity evidence. |
| DEC-028; Proposed | Public cache exposure | Long TTL vs no cache vs bounded short TTL | Public projections only, bounded TTL (proposed <=5 minutes after a purge request), origin immediate, fail closed on purge failure. Owner approves the window (`OPEN-012`). | Privacy owner | Any leakage or purge incident. |
| DEC-029; Deferred | Future customization seam for derived directories | (a) Build an instance/white-label layer now; (b) keep TechDir-specific code and record branding as a future seam only | Choose (b) for now: `branding/` plus `packages/design-tokens` is the intended future customization seam if a second directory product is pursued. No instance configuration, override mechanism, multi-tenancy or generic theme system is implemented (`NG-002`, `NG-003`, `DEC-001`). | Product owner, 2026-12-15 | Trigger: concrete demand for a derived directory product. Then reopen as a separate change with a validated contract and a real second consumer. |

## Interface and implementation conventions

- **Languages:** Rust, TypeScript, Kotlin. Code, identifiers, comments and architecture artifacts in English; the six root artifacts (`README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `THIRD_PARTY_NOTICES.md`, `LICENSE`) are kept PT-BR per `DEC-022`.
- **Rust:** `cargo fmt`, `clippy -- -D warnings`, `cargo nextest`, `cargo audit`, `cargo deny`, `cargo machete`; errors via `thiserror` internally and stable public envelopes; no `unwrap` on request paths; domain layers free of Axum/SQLx.
- **TypeScript:** strict mode; ESLint (or Biome - pick one); Prettier only if needed; Server Components by default; no brand-scale colors; generated API types.
- **Kotlin:** one primary linter (Detekt or ktlint), Gradle Kotlin DSL, version catalog, immutable UI state, no Context in ViewModels.
- **Module shape (Rust API):** `domain` (concepts/invariants), `application` (use cases/authz/transactions/ports), `infrastructure` (persistence/adapters), `http` (transport mapping only); cross-module access via public application interfaces, not foreign tables.
- **Repository guidance:** root `AGENTS.md` is the primary source; `apps/<app>/AGENTS.md` and `crates/<domain>/AGENTS.md` may add local rules without duplicating root policy.
- **Design tokens:** semantic names only; platform generators produce web CSS vars, Android resources and desktop constants.

## Contract and data sketches

```text
Public profile DTO (illustrative, not implemented)
GET /api/v1/public/profiles/{slug}?locale=pt-BR
200 { id: public_id, slug, display_name, headline, summary, roles[], seniority,
      skills[{id,label}], languages[{id,proficiency}], location{country,state,city?},
      links[{type,url,label}], availability_indicator?, updated_at, locale, original_locale }
   -- never: email, phone, legal_name, exact address, salary_expectation, notes, consent, internal ids
404 neutral error for hidden/suspended/unknown
429 rate-limited with retry-after
```

```text
Contact request (illustrative)
POST /api/v1/contact-requests  Idempotency-Key: <uuid>
{ recipient_id, purpose, context, opportunity_ref?, shared_fields[], message }
-> 201 { id, state: sent, created_at }
-> 409 duplicate/idempotent replay
-> 403 recipient not accepting / blocked
-> 422 validation
-> 429 quota
State machine: sent -> accepted|declined|ignored|withdrawn|blocked|reported
```

These sketches are proposals for contract design; they are not implemented APIs.
