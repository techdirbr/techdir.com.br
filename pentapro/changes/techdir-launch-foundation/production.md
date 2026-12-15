# PRODUCTION · Change

Baseline: greenfield. No accepted operating contract exists; `pentapro/production/` holds Pending scaffolds. Source inputs: `[ARCH]` deployment/environment guidance, `[SPEC]` production design, `[BIZ]` operational plan.

## Environments, setup, and configuration

| Operation | Command or procedure and verification status | Working directory / prerequisites |
| --- | --- | --- |
| Install dependencies | Structure stage done; app dependencies pending. Root configs and lockfiles exist (`Cargo.toml`, `pnpm-workspace.yaml`, generated `Cargo.lock`/`pnpm-lock.yaml`). Rust toolchain pinned (1.100.1); pnpm workspace resolves via `npx pnpm@10.0.0` — a global pnpm binary is still missing locally. Planned local commands: `just bootstrap`, then per-app installs after scaffolding. | Repository root / MS-1 |
| Configure and start locally | `.env.example` exists (names only, no secrets). No app can start yet because no app scaffold exists. | MS-1 (scaffold stage) |
| Run checks and build | `just check` verified 2026-12-15 for structure + Cargo metadata only. Planned targets in `justfile`: `check-rust`, `check-web`, `check-android`, `check-desktop`; see `proof.md`. They remain pending until scaffolds exist. | MS-1 |
| Apply migrations and prepare test data | Pending. Planned: SQLx migrations as a controlled step; synthetic fixtures only. | MS-3 |
| Package, install, or deploy | Pending. Planned: multi-stage Docker images for API and Web; Compose deployment to staging then production. | MS-5 |
| Recover or restore | Pending. Planned: restore from verified SQLite online backup into an isolated environment, integrity check, then controlled cutover. | MS-5 |

### Environments

| Environment | Purpose | Data and access |
| --- | --- | --- |
| Local | Development and agent work | Synthetic or sanitized data only; no production credentials |
| CI | Build, lint, unit/integration/contract checks | Ephemeral fixtures; minimal permissions |
| Staging | Release candidate, migration rehearsal, E2E, operational drills | Synthetic or approved anonymized data; production-like config without production secrets |
| Production | Live network and services | Real personal/professional data; least privilege; audited access |

Production data is never copied into development or AI test fixtures without explicit authorization and anonymization.

### Configuration

Configuration categories (names to be finalized with the implementation; values are never in Git):

- Public web URL and API base URL; allowed origins/trusted proxies.
- Database path and SQLite connection settings (journal, busy timeout, pool).
- Session/auth secrets and cookie settings; Argon2 parameters.
- E-mail provider credentials and sender identity.
- AI provider credentials, model configuration, per-user quotas and global cost ceiling (if AI is enabled).
- Rate-limit and abuse quotas; contact/message limits.
- Object/file storage settings (only if uploads are enabled).
- Logging, telemetry and error-monitoring configuration with redaction.
- Backup destination, encryption key reference and schedule.
- Supported locale list and default locale.
- Feature flags for controlled availability (never used as authorization).

Startup must fail safely when required configuration is absent or invalid. Secrets are injected at runtime, rotated with a documented procedure, never printed in diagnostics or baked into images.

## Release, update, and recovery

- **Release owner and authority:** the product owner (or an explicitly delegated release operator) authorizes staging and production deployment. Implementation or a passing build does not authorize deployment. [PROCESS gates]
- **Artifacts:** immutable versioned API/Web container images identified by digest and source commit; Android/desktop/extension artifacts when in scope. Migrations are versioned with the backend.
- **Rollout:** build -> CI gates -> staging deployment with migrations rehearsal and smoke tests -> owner approval -> production backup -> controlled migration -> deploy -> health/readiness -> smoke checks -> monitor -> record release outcome. Rollback or forward recovery follows the migration's reversibility.
- **Known limitations at launch:** Android/Desktop/extension/MCP parity may be incomplete; AI resources may be limited or disabled; commercial pricing is not fixed. Each is marked blocking or non-blocking in the release record; none may be silently omitted.
- **Data migration:** expand/migrate/contract for overlapping app versions; backup before destructive or irreversible steps; no concurrent migration from every replica (single writer); test against a production-like copy; record migration version; some transformations are forward-recovery only.
- **Backup and recovery:** automated encrypted backups to a separate failure domain; SQLite online backup or coordinated snapshot (never a blind copy of a live WAL database); integrity validation; restore drills in isolation; retention and deletion policy; RPO/RTO are `Pending` (`OPEN-012`). "A backup that has never been restored is not proven recoverable."
- **Distribution and updates:** app store/desktop packaging/extension store strategies are `Pending` (`OPEN-019`). Libraries and installed apps define supported upgrades and removal behavior, including user-data treatment.

### Operational acceptance criteria

- `AC-017` Given committed profile and account records, when the API container is replaced while the persistent SQLite volume remains, then the records are still readable and consistent after restart.
- `AC-018` Given a scheduled encrypted backup, when it is restored into an isolated environment, then SQLite integrity checks and representative account/profile/visibility/job records pass, and the drill duration is recorded.

These are operational acceptance criteria; they remain `Unverified` until executed against a real deployment.

| Supported version / platform / consumer | Compatibility commitment | Upgrade / migration / coexistence path | Deprecation or end-of-support trigger | Verification reference |
| --- | --- | --- | --- | --- |
| API v1 / Web first | Additive changes preferred; breaking changes require versioning and deprecation | OpenAPI contract, generated clients | Owner-approved deprecation window | `CHECK-C1` |
| Android client (when supported) | Supported client window maintained against API | Store rollout; backward-compatible API during window | Minimum supported version policy | `CHECK-C1` |
| Desktop/extension (when supported) | Per distribution channel | Explicit update mechanism or manual replacement | Product decision | `OPEN-019` |
| SQLite schema | Forward migrations; rollback limits recorded | Expand/contract, backup/restore | Irreversible migration documented | Restore drill |

## Launch, documentation, and customer operations

- **Launch tier:** controlled private/early-access launch first (invited professionals, recruiters and pilot companies), then public beta when privacy, moderation, support and recovery evidence exist. General availability is a separate owner decision. No launch tier is claimed as authorized here.
- **Required documentation before launch:** user help (profile, privacy, contact, blocking, deletion), recruiter/company guide, service catalogue and terms, admin/moderation runbook, API/OpenAPI reference, migration/backup runbook, troubleshooting, release notes, privacy notice, terms of use and cookies.
- **Support model (`OPEN-013`):** channel and hours to be approved; at minimum an issue/report route with measured response. No written SLA is evidence that support is staffed.
- **Commercial operations:** service intake, qualification, contracts, fee basis, invoicing and capacity are owner operations; pricing is not published until approved (`OPEN-002`). The platform must not imply guaranteed hiring.
- **Onboarding and feedback:** professional onboarding to a first published profile; company onboarding to a page and first consented relationship; feedback routes into PRODUCT/PROCESS.
- **Public announcements, partner/marketplace and legal notices:** only with owner authorization; no launch claim from a deployment alone.

## Operation, support, and maintenance

| Signal / requirement reference | Indicator, data source, target, and window | Alert / severity / actionable trigger | Owner / response expectation / runbook | Evidence reference |
| --- | --- | --- | --- | --- |
| NFR-012 | API latency/error rate, Web TTFB, search latency | Baseline-derived thresholds after MS-3; error-budget policy later | Technical owner / investigate on sustained breach | `RB-001` |
| NFR-007/008 | SQLite size, WAL growth, busy/locked errors, write latency, backup age, last restore drill | Any failed backup or restore drill is high severity | Technical owner / same-day triage | `RB-002`, `RB-003` |
| NFR-003/014 | Privacy leakage alarms, auth failures, rate-limit denials, admin actions | Confirmed private-data exposure is critical | Privacy/security owner / immediate containment | `RB-004` |
| NFR-011 | Abuse signals, reports, blocks, message quotas | Spike above baseline | Trust & Safety owner / review queue | `RB-005` |
| NFR-004 | Missing translation keys, fallback rate | Missing critical legal/consent string blocks release | Localization owner / fix before release | `RB-006` |
| REQ-030 | AI requests, quota denials, provider latency/errors, cost | Cost ceiling reached disables gracefully | Product/technical owner / adjust caps | `RB-007` |
| ALL | Job/outbox depth, oldest pending age, dead-letter growth, worker heartbeat | Backlog age threshold | Technical owner / retry or scale worker | `RB-008` |

- **Logs vs audit:** operational logs are structured, correlated, access-controlled and redacted; audit records are separate, append-only where practical, retained per policy and cover privileged/security-relevant actions. No tokens, passwords, private contact data or message content in logs.
- **Ownership:** technical owner for availability/data integrity; privacy/security owner for incidents; product owner for moderation policy and commercial operations. One person may hold several roles initially; backup ownership is a launch-readiness gap.
- **Incident handling:** classify (privacy/security, availability, data integrity, abuse, AI provider, content); preserve evidence; contain; notify per legal obligations; maintain timeline, impact and affected records; corrective actions with follow-up checks. No candidate data beyond necessity in tickets.
- **Health/readiness:** separate liveness (process) and readiness (config + DB usable) for API, Web and worker; no secrets or topology in responses; do not route traffic before readiness.
- **Data lifecycle:** scheduled retention/deletion jobs with failure handling and verification; consent and deletion requests processed with audit; backups follow their own lifecycle and no false deletion claim is made while recoverable copies remain.
- **Maintenance:** dependency updates, vulnerability triage, license inventory, SBOM where needed, patch policy, emergency-fix procedure and supported-version policy. Capacity and cost reviews are owner decisions.

### Runbooks (planned, unexecuted)

- `RB-001` API/Web availability degradation: verify provider/host, check health/readiness, logs, SQLite locks, recent release; roll back app code if correlation is clear.
- `RB-002` SQLite corruption or lock saturation: stop writers, preserve files, restore verified backup, reconcile data, resume.
- `RB-003` Backup failure/restore drill: verify destination, encryption, age; run isolated restore; record evidence.
- `RB-004` Privacy/security incident: contain access, preserve evidence, assess affected data, notify owner/legal, remediate, regression test.
- `RB-005` Abuse wave: tighten quotas, review reports, block/suspend, communicate, monitor.
- `RB-006` Localization defect: identify missing key, fix source, review translation, rerun checks.
- `RB-007` AI provider failure or cost spike: disable resource, show clear state, preserve quota accounting, notify.
- `RB-008` Job/outbox backlog: inspect dead letters, leases, idempotency; retry only after reconciling external effects.

No runbook has been executed; all are `Unverified` plans.
