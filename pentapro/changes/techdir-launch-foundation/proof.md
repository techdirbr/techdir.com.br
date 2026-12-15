# PROOF · Change

Baseline: greenfield. `pentapro/proof/` holds Pending scaffolds. **No test, build, deployment or production check has been executed for this specification. Every check below is planned and therefore `Unverified`.**

Verification (implementation satisfies requirements) is distinct from validation (the product is useful in real workflows) and from evidence (actual revision-bound output of an executed check).

## Acceptance and traceability

| Requirement / criterion | Task or change | Verification method | Result | Evidence and tested revision |
| --- | --- | --- | --- | --- |
| REQ-001/002/003; AC-002 | TASK-007 | Auth integration tests: registration, verification, login, recovery, rotation/revocation, rate limits, enumeration resistance | Unverified | None |
| REQ-004; AC-019 | TASK-007/018 | Export and deletion lifecycle test incl. retention exceptions and audit | Unverified | None |
| REQ-005/006/010/011; AC-003/004/005/052 | TASK-008/011 | Profile lifecycle, preview == public projection, taxonomy IDs, conflict, freshness | Unverified | None |
| REQ-007/008/009/026; AC-006/024/031/037 | TASK-004/008/018 | Field classification, visibility scopes, withdrawal, mute; leak tests across API/HTML/facets/cache/logs/errors | Unverified | None |
| REQ-012; AC-005 | TASK-010 | Original-language profile content keeps its language indicator; no fabricated translation; fallback is safe and labeled | Unverified | None |
| REQ-013/014/015; AC-001/007/009 | TASK-009/010 | Search semantics, normalization, filters, pagination stability, private-data leakage, existence oracle | Unverified | None |
| REQ-016; AC-015/016 | TASK-016 | Crawl representative routes: status, canonical, hreflang, robots, sitemap, metadata, JSON-LD, cache invalidation | Unverified | None |
| REQ-017/019/020; AC-025/030 | TASK-013 | Company page, follow vs interest vs talent community, withdrawal, workspace isolation | Unverified | None |
| REQ-018/024/039/040/041; AC-010/032/051 | TASK-012 | RBAC/IDOR, moderation case lifecycle, audit integrity, badge provenance, abuse controls | Unverified | None |
| REQ-021/022/023/025/027/028; AC-023/026/027/028/029/042 | TASK-013 | Request state machine, consent enforcement, quota, idempotency, notification, no private contact | Unverified | None |
| REQ-029/030; AC-012/013 | TASK-021 | AI disclosure, grounding/fabrication tests, quota, timeout, prompt injection, no auto-send | Unverified | None |
| REQ-031/032/033/034/035; AC-033/039/040/041/043/045 | TASK-013 | Intake validation, engagement state machine, authorization, consent-before-disclosure, client isolation, free/paid separation | Unverified | None |
| REQ-036/037/038/047; AC-044/049 | TASK-013 | Workspace lists/notes isolation, vacancy fields/lifecycle, application vs networking state | Unverified | None |
| REQ-042; AC-001/016 | TASK-010/016 | Six-locale route/content/metadata/format checks; missing-key CI; fallback behavior | Unverified | None |
| REQ-043; AC-014 | TASK-014/015 | Web/Android same domain outcome for profile/visibility through the real backend | Unverified | None |
| REQ-044/045/046; CHECK-P6 | TASK-020 | MCP handshake/tool authorization; Desktop/extension compile and consume shared core where in scope | Unverified | None |
| NFR-001; CHECK-W1 | TASK-010 | Browser/device matrix, responsive layouts, keyboard navigation | Unverified | None |
| NFR-002 | TASK-016 | SSR/SSG rendering without client JS for primary content; metadata inspection | Unverified | None |
| NFR-003; CHECK-S2 | TASK-018 | Automated private-data leakage suite with seeded private fixtures | Unverified | None |
| NFR-004; CHECK-L1 | TASK-010/016 | Translation completeness and locale QA | Unverified | None |
| NFR-005 | TASK-015 | Cross-client contract tests through the same backend | Unverified | None |
| NFR-006; CHECK-O1 | TASK-017 | Reproducible Docker build, compose smoke test, non-root runtime | Unverified | None |
| NFR-007/008; AC-017/018 | TASK-017/018 | Container replacement with persistent volume; backup restore drill + integrity check | Unverified | None |
| NFR-009; AC-020 | TASK-018 | Automated accessibility checks + manual keyboard/screen-reader review | Unverified | None |
| NFR-010; CHECK-S2 | TASK-018 | Log scanning for secrets/private data | Unverified | None |
| NFR-011; AC-032 | TASK-018 | Rate-limit and abuse tests | Unverified | None |
| NFR-012 | TASK-019 | Performance baseline: profile TTFB/render, search latency at representative volume, API p50/p95/p99, SQLite write contention, AI latency/cost, Android startup | Unverified | None |
| NFR-013; CHECK-C1 | TASK-005/006 | OpenAPI validation, generated-client drift, breaking-change detection, error envelope | Unverified | None |
| NFR-014; CHECK-S1 | TASK-018 | Threat-model-driven security tests: auth, IDOR, CSRF, XSS, SSRF, redirects, uploads (if any), admin, dependencies | Unverified | None |
| NFR-015 | TASK-007/018 | Data-subject request procedures and consent withdrawal downstream handling | Unverified | None |
| NFR-016; CHECK-P1 | TASK-003/020 | Workspace dependency graph and target builds prove client-safe never depends on server-only | Unverified | None |
| NFR-017 | TASK-020 | FFI call count, latency, memory and initialization measurements for the first shared operation | Unverified | None |

All `AC-*` identifiers are defined with their feature in `product.md` (operational `AC-017`/`AC-018` in `production.md`). No CHK-* execution record exists yet; planned check families are `CHECK-P*` (shared Rust/platform), `CHECK-C*` (contracts), `CHECK-S*` (security/privacy), `CHECK-O*` (operations), `CHECK-W*` (web), `CHECK-A*` (Android), `CHECK-D*` (desktop), `CHECK-E*` (extension), `CHECK-M*` (MCP), `CHECK-L*` (localization), `CHECK-U*` (usability/validation). Individual check IDs are assigned when each check is authored; a family name is a placeholder, never executed evidence.

| Check family | Scope | Typical method | Gate |
| --- | --- | --- | --- |
| `CHECK-P1` | Shared-Rust crate boundary and native/WASM/UniFFI consumption | Dependency graph inspection, target builds, integration tests | Integration |
| `CHECK-P2` | Taxonomy, profile model and canonical identifiers | Schema/contract tests, fixture round-trips | Integration |
| `CHECK-P4` | Web/mobile presentation, responsive and accessibility behavior | Browser matrix, keyboard/screen-reader review, automated checks | Release |
| `CHECK-P5` | Matching explainability and fairness (deferred) | Criteria review, outcome evaluation, human oversight | Later increment |
| `CHECK-P6` | MCP, Desktop and extension platform surfaces | Handshake/tool authorization, compile and bounded platform tests | Integration |
| `CHECK-C1` | API/event contracts, generated clients, breaking changes | OpenAPI validation, drift check, contract tests | Integration |
| `CHECK-S1` | Security controls and threat-model scenarios | Auth/IDOR/CSRF/XSS/SSRF/dependency tests | Release |
| `CHECK-S2` | Privacy leakage and logging hygiene | Seeded private fixtures across all surfaces, log scanning | Release |
| `CHECK-O1` | Deployment, persistence and recovery | Docker smoke, container replacement, backup/restore | Release |
| `CHECK-W1` | Web browser/device matrix | Playwright and manual supported browsers | Release |
| `CHECK-A1` | Android journeys and lifecycle | Unit, Compose UI and device/emulator tests | Release when Android is in scope |
| `CHECK-D1` | Desktop compile/binding/UX viability | Build matrix, binding tests, manual viability | Later increment |
| `CHECK-E1` | Extension permissions, messaging and CSP | Manifest inspection, integration tests | Later increment |
| `CHECK-M1` | MCP transport, scopes and audit | Handshake, authorization and audit tests | Later increment |
| `CHECK-L1` | Localization completeness and quality | Missing-key CI, locale review, format checks | Release |
| `CHECK-U1` | Usability and product validation | Moderated tasks, interviews, pilots | Before broad launch |

## Verification and validation strategy

- **Rust/domain:** unit tests per crate for invariants (visibility, publication, ownership, consent transitions, taxonomy, quota accounting); property-based tests for complex invariants when valuable; integration tests for services with temporary SQLite; migration tests from empty and prior schema; concurrency/idempotency tests for contact, chat and outbox.
- **Contracts:** OpenAPI lint/validation; every public endpoint documents auth, authorization, validation, pagination, sorting, filtering, errors and deprecation; generated TS/Kotlin clients are deterministic; breaking changes against the accepted baseline fail CI; error envelope has stable codes, correlation IDs and no stack traces/SQL/secrets/private fields.
- **Web:** component tests for profile form, privacy controls, search filters, locale switcher, request flow and service intake; Playwright for critical journeys (onboarding -> publication -> discovery -> request -> accept -> message -> privacy change -> service inquiry); SSR/metadata/cache isolation; keyboard and screen-reader checks.
- **Android:** ViewModel/coroutine tests; repository/mapping; Compose UI for core screens; navigation/session expiry; offline/poor-network; Macrobenchmark when the app is in launch scope.
- **Desktop/extension/MCP:** compile and binding integration for Desktop; extension permission/message/CSP tests; MCP handshake, tool authorization, scope and audit tests.
- **Security/abuse:** private-contact leakage; horizontal/vertical escalation; credential stuffing; CSRF/XSS/SSRF/open redirect; malicious links/uploads; prompt injection and AI data exfiltration; enumeration/scraping resistance; admin least privilege/audit.
- **Operational:** Docker start/health/shutdown; persistent volume across replacement; backup/restore/integrity; interrupted migration; provider outage/retry; SQLite lock contention; disk-full and backup-destination failure.
- **Critical oracles:** for each critical rule, concrete input/output examples are derived from PRODUCT independently of the implementation, then reused to test both code and tests. A test that would still pass with the wrong behavior is not accepted as evidence.

## Risk coverage and test data

| Risk / requirement / AC IDs | Failure or boundary to exercise | Method / environment / data | Expected result / check reference | Owner / evidence or gap |
| --- | --- | --- | --- | --- |
| RISK-003 / INV-001 / AC-006/009/031 | Private contact or availability leaked via API, HTML, metadata, facets, cache, logs, errors, alternate locale | Integration + security suite with seeded fixtures | No private value in any inspected surface | Security owner / none yet |
| RISK-002 / AC-028/032 | Spam, harassment, block bypass, request flooding | Abuse scenarios with two accounts + rate limits | Enforcement and audit hold | Trust owner / none |
| RISK-013 / INV-005 / AC-043 | Client sees candidate data before scoped consent | Engagement workflow test with two workspaces | Denied before consent; audited | Privacy owner / none |
| RISK-004 / NFR-007/008/012 | Write contention, container loss, backup failure | Load + kill/restore drill | Data preserved; restore passes integrity | Technical owner / none |
| RISK-010 / REQ-047 | Biased or opaque ranking | Criteria review + outcome tests when matching exists | Documented criteria; no sensitive proxies | Product/security / deferred |
| RISK-018 / NFR-013 | Client/API drift | CI generation + breaking change test | Drift fails the build | Technical owner / none |
| RISK-001 / MET-001 | Two-sided density | Pilot cohort measurement | Relationships, not registrations | Owner / no data |

- **Test data:** synthetic fixtures by default; one realistic volume generator for search/performance; private-field sentinel values for leak tests; no production personal data in dev/AI. Fixture provenance, seeds, setup/reset/cleanup and ownership are recorded with each suite.
- **Environments:** local and CI for automated checks; staging for E2E/operational drills; Android emulator/device when in scope; Desktop OS matrix per `OPEN-021`; production only for smoke and post-release observation with authorization.
- **Flaky checks:** investigated and fixed; never silently removed from a gate. A known flake is recorded with owner and quarantine scope while a replacement check protects the risk.
- **Defect severity:** S1 privacy/security/data loss/complete outage blocks release; S2 major journey broken or workaround absent blocks the affected journey; S3 minor with workaround is tracked; S4 cosmetic.

## User validation and experiments

| Validation ID / objective or hypothesis | Method / representative participants or stakeholder | Scenario / baseline or comparison / window | Success, failure, guardrails, and limitations | Owner / decision / evidence |
| --- | --- | --- | --- | --- |
| VAL-001 / DISC-001 | Structured interviews: 15 recruiters, 20 IT professionals, 5 hiring managers (planned, not recruited) | Ask about past behavior, tools, costs, frustrations; no hypothetical feature polling | Findings change requirements or invalidate the networking-barrier hypothesis; qualitative, not statistical | Owner / revise PRODUCT / none |
| VAL-002 / DISC-002 | Paid sourcing/specialist recruitment pilots | Real briefs and paid deliverables | Willingness to pay evidenced by contract, not opinion | Owner / pricing and service scope / none |
| VAL-003 / profile usefulness | Moderated tasks with professionals across roles/seniority | Create/publish/preview privacy; search a skill; send/accept a request | Task completion, comprehension of public/private, confidence; sample limits recorded | Product owner / UX changes / none |
| VAL-004 / recruiter discovery | Recruiters search for specific skills and assess profile summaries | Without private contacts | Relevant results, no leakage, usable filters | Product owner / search changes / none |
| VAL-005 / six-locale comprehension | Native reviewers per locale | Navigate and complete core tasks | No critical mistranslation; legal strings reviewed | Localization owner / translation fixes / none |

Technical test passes do not establish product usefulness; validation results will be recorded separately with participants, method, window and limitations. No participant has been recruited and no result is claimed.

## Quality gates and exceptions

- **Task gate:** applicable focused checks pass for the exact revision; no new warnings; review of the diff.
- **Integration gate:** module/integration/contract checks pass; migration and privacy impacts addressed; generated clients current; relevant review complete.
- **Release gate:** full suite per platform in scope; security/privacy checks; staging smoke; backup verified; migration rehearsal; documentation and rollback/forward-recovery owner; no unresolved S1/S2; accessibility and localization for affected journeys; owner release authorization.
- **Acceptance gate:** the product owner reviews demonstrated behavior, evidence, limitations and residual risk. Document acceptance, implementation verification and release acceptance remain distinct.
- **Exceptions:** an authorized exception records owner, rationale, impact, mitigation, expiry/follow-up, and leaves the underlying result `Fail` or `Unverified`. No exception may waive a non-waivable legal/privacy obligation without the responsible authority.

Required evidence for a release: exact commit/artifact digest, tool versions, commands, results, environment, data scope, and links to each gate. "Tested" without a reproducible command/result is insufficient.

## Post-release validation

For the launched revision and cohort: monitor MET-001..MET-012 and operational signals for at least the first 90 days; define who may pause rollout, disable a feature, roll back or schedule follow-up. Review whether the original assumptions held, unexpected user behavior, support and cost impact, and resulting product/specification changes. Record actual deployment, rollback or restoration only after execution, with artifact/data scope, timestamp, result and unresolved gaps.

## Learning and effectiveness

Track product outcomes with delivery indicators: time to an accepted increment, escaped defects, rework, operating cost and human interruptions. Use findings to improve the specification and workflow, never code volume as success. For a material escaped defect or recurring incident, record affected requirement/check references, detection stage, supported cause, fix, regression coverage and an owned prevention action; keep uncertainty where the cause is unknown.
