# PRODUCT · Change

Baseline: greenfield. No accepted PRODUCT baseline exists; `pentapro/product/` holds Pending scaffolds. The legacy `docs/techdir-pentapro-specification.md` (DevDir v0.4.0-draft) is an input only: its brand, platform scope and service catalogue are superseded where this change differs.

Sources are cited as `[BIZ]` = `docs/techDir_Plano_Estrategico_e_Operacional_v1.1.md` + `docs/TechDir_Plano_Empreendedor_MVP_e_Crescimento_v1.0.pdf`; `[ARCH]` = `docs/techdir-architecture-bootstrap.md` (+ the older variant); `[SPEC]` = the legacy DevDir PentaPRO draft; `[CONV]` = `docs/techdir-responses.md`.

## Specification at a glance

- **Problem, audience, and evidence:** Brazilian technology professionals lack a bilateral, continuous professional network; companies and recruiters lack a structured, consent-based way to discover and relate to that talent. Evidence is documentary and hypothesis-based; no user interviews have been executed yet (`DISC-001`). [BIZ]
- **Product bet and principles:** a free bilateral network for Brazilian tech talent, monetized through company-contracted recruitment, hunting, selection and intermediation services - not through access, subscriptions, message credits or data sale. [BIZ][SPEC]
- **Expected outcome and guardrails:** useful professional relationships per month, qualified opportunities, service hires and continued activity after employment; guardrails for privacy, spam, abuse, vacancy quality, feedback, margin and AI cost (`MET-001`..`MET-012`).
- **Selected increment and exclusions:** `INC-1` launch foundation - public profiles and directory, privacy controls, company pages, following/interest, consent-based contact and basic messaging, moderation/verification baseline, service intake, six locales, Web + API + shared Rust proof. Full ATS, payments, marketplace, white-label, multi-tenancy and `develop-your-directory` are excluded (`NG-001`..`NG-010`).
- **Solution direction and constraints:** modular-monolith Rust backend as authority; Next.js web; shared Rust crates across platforms; OpenAPI contract; SQLite first; Android/Desktop/extension/MCP expand behind the launch gate. [ARCH]
- **Principal risks, unresolved decisions, and next action:** low two-sided density, spam/harassment, private-data exposure, SQLite limits, unproven willingness to pay, AI cost and legal exposure. Blocking decisions are consolidated in `OPEN-001`, `OPEN-003`, `OPEN-004`, `OPEN-007`, `OPEN-011`, `OPEN-012`, `OPEN-013`, `OPEN-014` and `OPEN-015` in `project.md`. Next action: specification review and owner decisions on the blocking set.
- **Decision or approval requested:** the product owner must approve the launch scope, the free/paid boundary, the contact/privacy policy and the open decisions marked blocking. No approval is inferred from this draft.

## Glossary

| Term | Meaning / boundary | Authoritative reference |
| --- | --- | --- |
| TechDir | The bilateral professional opportunity network and the company operating it (`techdir.com.br`). | [BIZ] |
| Professional (candidate) | A Brazilian or Brazil-connected IT professional using the network. Also called "candidate" in recruitment contexts. Not synonymous with "developer": the brand covers all IT specialties. | [BIZ] |
| Recruiter | A person acting for a company, agency or independently to discover and contact talent. Requires disclosed identity and affiliation. | [BIZ][SPEC] |
| Company / Organization | A legal or operational entity with an institutional page; may have members with roles. | [SPEC] |
| Public profile / public projection | The explicitly public subset of a professional's data, rendered from a dedicated projection - never the account record. | [SPEC] |
| Private data | Contact details, credentials, legal identity, exact address, expectations, notes, consent and audit data that are not public by default. | [SPEC] |
| Availability posture | One of six candidate-controlled states: not looking; open to conversation; evaluating proposals; actively looking; available for projects; temporarily unavailable. Private by default with a visibility scope. | [BIZ][SPEC] |
| Visibility scope | Who may see a field: private to self; verified recruiters; public coarse indicator. | [SPEC] |
| Follow | A relationship with a company page that does not require a vacancy. | [BIZ] |
| Interest | An explicit signal from a professional to a company/recruiter, distinct from following. | [BIZ] |
| Talent community (opt-in) | An explicit company community membership, distinct from following, with its own consent and withdrawal. | [SPEC] |
| Contact request | A contextual first-contact request carrying sender identity, organization, purpose and role context; accepted, declined, ignored, blocked, reported or withdrawn. | [BIZ][SPEC] |
| Mediated contact | Communication that does not reveal private e-mail or telephone; the platform mediates.
| Relationship | The durable professional connection between a person and an organization or another person, independent of a vacancy. | [BIZ] |
| Opportunity | A job, project, contract or other engagement published or handled by TechDir. | [SPEC] |
| Application | A professional's manifestation of interest in a specific opportunity - a different workflow from networking. | [SPEC] |
| Engagement | A contracted human recruitment service from intake through closure. | [BIZ] |
| Brief / scorecard | The structured role definition agreed with a client before sourcing. | [BIZ] |
| Shortlist | A consented, evidence-backed candidate set presented to a client. | [BIZ] |
| Provenance | The source label for a claim: candidate-declared, link-derived, document-reviewed, independently assessed or TechDir-verified. | [SPEC] |
| Verification level | The explicit scope of a verification badge (e-mail, identity, company domain, recruiter affiliation, credential). | [SPEC] |
| Matching | Explainable talent-opportunity compatibility; advisory, never a hiring decision. | [ARCH] |
| Talent pool / list | A company's saved, access-controlled group of professionals with notes. | [SPEC] |
| Workspace | A company or agency boundary isolating its members, lists, notes and engagements. | [SPEC] |
| MCP server | The TechDir Model Context Protocol surface that exposes authorized capabilities to AI agents. | [ARCH] |
| Agent delegation | An AI agent acting for a user under explicit scopes, audit and human approval for consequential actions. | [CONV] |
| Shared Rust core | Client-safe domain/use-case crates consumable by server and clients. | [ARCH] |
| Server-only crate | Persistence, definitive authorization, private integrations, jobs and admin operations. | [ARCH] |
| Binding | WASM, UniFFI or native adapter exposing shared crates to a platform. | [ARCH] |
| Increment | A coherent, independently useful delivery slice (`INC-n`). | This specification |

## Strategy, principles, and stopping criteria

- **Vision and strategic intent:** "Ser uma rede de referência para descobrir, conhecer e contratar profissionais brasileiros de tecnologia, com relações profissionais que continuam antes, durante e depois de uma contratação." [BIZ]
- **Why now and why this:** the venture was consolidated in December 2026 through a strategic plan (v1.1), an MVP/growth plan (v1.0) and a full architecture bootstrap. AI reduces software cost but not trust, network density or operational responsibility; the durable advantage is relationships, consented data and service execution. [BIZ][ARCH]
- **Principles and decision heuristics (Confirmed direction):**
  1. Free network access for professionals and companies; no subscriptions, message credits or paid ordinary networking. [BIZ]
  2. Privacy by design: private contact details never appear in public surfaces. [BIZ][SPEC]
  3. Backend authority for authentication, authorization, protected data and privileged operations. [ARCH]
  4. Bilateral, continuous relationships - the employed professional is not treated as inactive. [BIZ]
  5. Brazilian talent specialization with global reach and English-language discovery. [BIZ]
  6. Evidence over claims: declared, verified and assessed information are labeled distinctly. [SPEC]
  7. Human accountability: AI assists, never decides hiring.
  8. Pragmatic modularity: share in Rust only what benefits; no premature framework.
  9. TechDir First: no white-label/multi-tenant extraction work now.
- **Business and stakeholder alignment:** free platform use is the owner's commercial choice [BIZ]; revenue services are the company's operation, not a paywall. No OKR, market size or funding figure is asserted.
- **Alternatives and differentiation:** compared with generalist networks, job boards, ATS/CRM and communities, TechDir combines Brazilian tech specialization, bilateral continuity, free essential networking, human services and global discovery. This is a positioning hypothesis, not proof of an empty market. [BIZ]
- **Success and stopping criteria:** success = useful consented relationships, qualified opportunities and delivered service outcomes with healthy economics. The hypothesis is invalidated if professionals do not maintain profiles, companies do not return, neither side pays for service pilots, or abuse/privacy harm outweighs value. A stop/narrow/change decision follows a documented pilot review - not an arbitrary metric.

## Problem, users, and outcomes

- **Problem and current alternatives:** professional information is fragmented across networks, repositories, portfolios, résumés and job platforms; discovery is unstructured and contact is noisy. Existing alternatives are generalist networks, job boards/ATS, recruitment CRMs and technical communities. [BIZ][SPEC]
- **Users and stakeholders:** professionals (all IT specialties and seniorities); companies; recruiters (independent, agency or in-house); service clients; anonymous visitors; moderators/admins; the TechDir operator. Affected non-users include professionals who are contacted or searched. [BIZ]
- **User journeys:** see `FEAT-001`..`FEAT-010` and `JRN-001`..`JRN-012`.
- **Value and success measures:** the north-star is useful professional relationships started per month, with qualified opportunities, hires through services and retention after employment as supporting outcomes; all targets are baselines to be measured, not invented numbers. [BIZ]
- **Product boundaries:** included - the launch network, company relationships, consented contact, service intake, moderation and the multiplatform foundation. Non-goals `NG-001`..`NG-010`:
  - `NG-001` Generic directory framework or template for third parties.
  - `NG-002` White-label product or multi-tenant hosting of many directories.
  - `NG-003` Extension marketplace or arbitrary component overrides.
  - `NG-004` Subscription, message credits or paid basic networking.
  - `NG-005` Sale, rental or unrestricted export of personal data.
  - `NG-006` Full ATS, payroll, employer of record or full HR suite.
  - `NG-007` Guarantee of employment, interview, salary, visa or placement.
  - `NG-008` General-purpose social network with an engagement-optimized feed.
  - `NG-009` The `develop-your-directory` product or upstream/fork synchronization.
  - `NG-010` Backward compatibility for external consumers that do not exist.

## User journeys

These are the core journeys; feature specifications and acceptance criteria refine them. No journey is implemented or verified.

| ID | Journey | Condensed main path | Key failure / boundary |
| --- | --- | --- | --- |
| JRN-001 | Professional onboarding and publication | Open in a locale -> register/verify -> accept terms/privacy -> complete profile -> preview public projection -> publish -> edit/unpublish/export/delete request | Private fields never in preview/public HTML; incomplete profile cannot publish required state |
| JRN-002 | Visitor discovers a professional | Open directory -> keyword/filters -> scan summaries -> open public profile -> use candidate-provided links | Empty result explains broadening; hidden profile returns neutral not-found |
| JRN-003 | Professional controls privacy | Edit fields/links/availability/preferences scopes -> preview -> save -> withdraw/mute/pause | Tightening visibility removes public access promptly; cache failure fails closed |
| JRN-004 | Company requests recruitment support | Submit structured brief -> acknowledgement without candidate contacts -> qualification -> owner/follow-up record | Duplicate submission idempotent; no promise before contract |
| JRN-005 | Professional uses free career resources | Select resource -> read disclosure -> provide minimal input -> receive labeled guidance -> edit/apply voluntarily | Provider failure/quota/refusal handled safely; no invented experience |
| JRN-006 | Android professional journey | Sign in -> view/edit profile -> privacy/availability -> browse/search -> public profile links -> notifications | Only supported parity; same backend rules; unavailable parity marked, not faked |
| JRN-007 | Continuous relationship while employed | Set posture/preferences -> follow companies -> express interest with no vacancy -> pause/revise | Employment never implies job search; public signal controlled |
| JRN-008 | Recruiter initiates consent-based contact | Disclosed identity/org -> sees permitted discovery fields -> sends contextual request -> recipient accepts/declines/blocks/reports -> conversation only if accepted | Declined/blocked cannot continue; rate limits and audit |
| JRN-009 | Professional initiates contact with company | Discover/follow -> choose route (interest, question, request) -> choose shared fields -> send -> track/withdraw | Shared fields scoped; no paid requirement |
| JRN-010 | Company maintains a talent community | Company page -> professional follows or opts into community -> company posts updates -> member can withdraw | Follow != opt-in; no export beyond consent |
| JRN-011 | TechDir delivers a recruitment engagement | Brief -> qualification/scorecard -> contract -> sourcing -> scoped consent -> screening -> shortlist -> interviews -> offer/closure -> follow-up | No data sharing before scoped consent; client isolation; no hiring guarantee |
| JRN-012 | Professional networks while employed | Mark not actively looking -> choose visibility -> receive only permitted contacts -> mute/block/pause -> remain in network after job changes | No employer inference; availability leak tests |

## Discovery evidence and user context

| Evidence / hypothesis ID | Finding or belief and affected segment | Source, method, date, and scope | Limitations / contradictory evidence | Related objective / validation plan |
| --- | --- | --- | --- | --- |
| DISC-001 | Professionals and recruiters do not network continuously because of perceived cost, low confidence, reactive habits, fear of bothering, low trust and generic noise. | `[BIZ]` hypothesis; `[SPEC]` repeats it as a hypothesis. No interviews executed. | Unproven and possibly segment-specific; contradicts users who already network heavily. | `VAL-001` structured interviews (15 recruiters, 20 professionals, 5 hiring managers). |
| DISC-002 | Companies will pay for sourcing/hunting/specialist recruitment. | `[BIZ]` hypothesis; no paid pilot yet. | Willingness to pay is unproven; free AI-era software could reduce it. | Commercial pilots before pricing. |
| DISC-003 | A free bilateral network can generate enough qualified supply for services. | `[BIZ]` hypothesis. | Two-sided density is the main market risk (`RISK-001`). | Measure active consented relationships, not registrations. |
| DISC-004 | Public, indexable profile pages can drive organic acquisition. | `[BIZ]`/`[SPEC]` proposal. | SEO depends on content quality, privacy policy and competition. | Measure impressions, indexing and profile-to-action conversion. |
| DISC-005 | Six locales serve the global positioning from the first release. | `[BIZ]` plan A confirms six; plan B says expand only with quality review; `[SPEC]` REQ-PROD-002 confirms six. | Translation quality and maintenance cost; default locale unresolved (`OPEN-005`). | Translation completeness checks and locale QA. |
| DISC-006 | Initial niches such as backend/platform, cloud/DevOps, data engineering, cybersecurity and Rust may have higher density value. | `[BIZ]` hypotheses. | Not validated; could create exclusion effects. | Test 1-2 specialties in the first density pilot. |

No persona biography, interview result or sample size is invented. Planned research is labeled planned.

## Outcomes and measurement

| Objective / measure ID and kind | Definition, population, and unit | Baseline / source and proposed or confirmed target | Window / evaluation owner | Data source / instrumentation | Guardrail and decision trigger |
| --- | --- | --- | --- | --- | --- |
| OBJ-001 / MET-001; user | Useful professional relationships started per month (accepted contact + meaningful reply, deduplicated per pair). | Unknown; baseline to collect. No numeric target before activation rates exist. | Monthly; product owner | Product events, privacy-minimized | Spam/block rate must not rise; drop triggers journey review. |
| OBJ-002 / MET-002; user | Qualified opportunities generated for professionals (matching or published opportunities with a real response). | Unknown | Monthly | Product events | Quality complaints reviewed. |
| OBJ-003 / MET-003; business | Hires completed through TechDir services. | Zero at launch | Quarterly | Engagement pipeline | Margin guardrail. |
| OBJ-004 / MET-004; user | Percentage of professionals still active after getting a job. | Unknown | 90 days | Profile activity | A drop contradicts the continuity premise. |
| OBJ-005 / MET-005; business | Qualified service leads and contracted engagements. | Unknown | Monthly | Service intake | No promises beyond delivered scope. |
| OBJ-006 / MET-006; technical | Public profile freshness (updated or reconfirmed within a defined period). | Unknown | Monthly | Profile metadata | Staleness triggers reminders and UX review. |
| OBJ-007 / MET-007; technical | Search-to-profile engagement and zero-result rate. | Unknown | Weekly | Search telemetry | Poor relevance triggers search review. |
| OBJ-008 / MET-008; trust | Confirmed privacy incidents (unauthorized disclosure/access). | Target: zero tolerated | Continuous | Incident record | Any confirmed incident is a release-blocking review. |
| OBJ-009 / MET-009; trust | Spam/abuse rate: blocked or reported messages per 1,000 contact events. | Unknown | Monthly | Abuse records | Threshold triggers limits and moderation review. |
| OBJ-010 / MET-010; technical | AI resource usefulness (completion, repeat use, feedback) - not token volume. | Unknown | Monthly | AI usage records | Cost per active user guardrail. |
| OBJ-011 / MET-011; technical | Localization quality: missing keys, fallback frequency, reported defects. | Target: no missing critical keys | Per release | CI checks + reports | A missing legal/consent string blocks release. |
| OBJ-012 / MET-012; business | Service contribution margin per engagement. | Unknown | Quarterly | Engagement economics | Negative margin triggers pricing/capacity review. |

Analytics events must be defined with trigger, schema version, minimal properties, owner, deduplication, purpose, access, retention and consent behavior before collection (`PROJECT` contract). No network telemetry is required for local-only features.

## Domain, data, and access

### Actors and roles

| Actor | Goals | Trust/access boundary |
| --- | --- | --- |
| ACT-ANON | Browse public directory and profiles | Public projection only; rate-limited |
| ACT-PRO | Maintain own profile, discover companies, network, use free resources | Owns own account data; sees only own private fields |
| ACT-RECRUITER | Discover public talent, contact with context, manage lists and client work | Workspace-scoped; no private contact data; verified affiliation |
| ACT-COMPANY-ADMIN | Manage organization page, members, interests, opportunities | Organization-scoped |
| ACT-MODERATOR | Review reports, suspend content, enforce policy | Privileged, audited, least privilege |
| ACT-ADMIN | Configure taxonomy, users, operations, audit | Privileged, audited |
| ACT-OPERATOR | Deliver recruitment engagements | Named-client scope; consent-bound |

### Business invariants

- `INV-001` Private contact fields (e-mail, telephone) are never selected by public query paths, rendered in public HTML, metadata, JSON-LD, sitemaps, logs, errors, facets or cache payloads.
- `INV-002` A profile cannot be public unless its publication preconditions hold: owner publication action, required fields, automated validation, and no active suspension. Ordinary publication uses post-moderation (automated validation, then reactive review on report or risk signal); flagged or high-risk content may be held for prior review. The moderation model and capacity are `Proposed` pending owner approval (`OPEN-013`).
- `INV-003` Authorization changes (unpublish, suspension, visibility tightening, block) take effect at the origin immediately. Public cached copies are purged with priority within an approved invalidation window - proposed at most 5 minutes for public pages, `OPEN-012` - and affected routes fail closed (`no-store`/neutral not-found) if invalidation fails.
- `INV-004` A declined, blocked or withdrawn contact request cannot continue messaging.
- `INV-005` Non-public candidate data is shared with a named client only after explicit, scoped candidate authorization; withdrawal stops future processing.
- `INV-006` A recruiter/company can never read another workspace's lists, notes or engagement data.
- `INV-007` Consent withdrawal stops future processing for that purpose and starts downstream retention/deletion handling.
- `INV-008` Ranking or visibility is never purchasable; no payment changes ordinary discovery.
- `INV-009` Declared, verified and assessed claims carry distinct provenance labels.
- `INV-010` The backend is the only authority for permissions and persistent state; clients may only pre-validate for UX.
- `INV-011` Canonical taxonomy IDs, not translated labels, are stored and compared.
- `INV-012` Every privileged/admin action that changes access or content is auditable.

### Controlled taxonomies (initial)

| Taxonomy | Values | Default visibility / rule |
| --- | --- | --- |
| Availability posture | not looking; open to conversation; evaluating proposals; actively looking; available for projects; temporarily unavailable | Private by default; optional coarse public indicator; exact value only within the chosen scope (`OPEN-004`) |
| Seniority ladder | Intern, Trainee, Junior, MidLevel, Senior, Specialist, Staff, Principal, Distinguished | Professional-declared; no automatic verification |
| Provenance label | candidate-declared; link-derived; document-reviewed; independently assessed; TechDir-verified | Shown wherever the claim is material; never upgrade without evidence |
| Profile lifecycle | draft; published; hidden/unpublished; suspended; deletion-requested; deleted | Only `published` appears publicly |
| Contact state | sent; accepted; declined; ignored; withdrawn; blocked; reported | Only `accepted` opens a conversation; an accepted conversation can later be blocked or reported; block is terminal for messaging |
| Engagement state | lead; qualified; brief-approved; contracted; sourcing; screening; shortlist; interviews; offer; closed; cancelled | Audited transitions with named operators |

### Permissions

| Action / resource | ANON | PRO | RECRUITER | COMPANY-ADMIN | MODERATOR | ADMIN |
| --- | --- | --- | --- | --- | --- | --- |
| Browse public profile/directory | Yes | Yes | Yes | Yes | Yes | Yes |
| View private contact data | No | Own | Only disclosed fields with consent | Only disclosed fields with consent | Per case need, audited | Per case need, audited |
| Edit professional profile | No | Own | Own (professional identity if also a professional) | No | No | Exceptional, audited |
| Publish/manage company page | No | No | Member | Yes | Review | Yes |
| Send contact request | No | Yes (to companies/recruiters) | Yes | Yes | No | No |
| Accept/decline/block | No | Own | Own | Own | Assisted, audited | Assisted |
| Create list/notes | No | No | Workspace | Workspace | No | Exceptional |
| Submit service brief | No | No | Yes | Yes | Yes | Yes |
| Manage engagement | No | No | Assigned | Client view | Supervise | Supervise |
| Moderate content | No | No | No | No | Yes | Yes |
| Configure taxonomy/settings | No | No | No | No | No | Yes |

### Data lifecycle

- Profile: `draft -> published -> hidden/unpublished -> suspended -> deleted-requested -> deleted` (retention exceptions recorded).
- Contact request: `sent -> accepted | declined | ignored | withdrawn | blocked | reported`; accepted opens a conversation bounded by consent.
- Engagement: `lead -> qualified -> brief-approved -> contracted -> sourcing -> screening -> shortlist -> interviews -> offer -> closed | cancelled`.
- Consent: `granted -> withdrawn -> expired`; evidence retained per policy.
- **Data owners, purposes, retention, export and deletion details** belong to `PROJECT` (`project.md#data-design`) and operations (`production.md`).

## Privacy, obligations, and inclusive use

- **Data categories (map owned by PROJECT):** account identity; professional public content; private contact and preferences; consent/authorization; messages; recruiter notes; engagement/commercial records; moderation/audit; AI usage; telemetry.
- **Obligations:**
  - LGPD (Brazil): controller/operator roles, legal basis per purpose, minimization, transparency, data-subject rights, retention, international transfer and supplier contracts must be reviewed by qualified privacy/legal advice. This specification does not establish compliance. [BIZ][SPEC]
  - Recruitment/intermediation and cross-border work may carry jurisdiction-specific obligations; outsourcing has separate legal review and is deferred. [BIZ]
  - Terms of service, privacy notice, cookie policy, community rules, B2B and recruitment contracts, candidate data-sharing authorization and consent records are required before commercial operation. [BIZ]
  - Anti-discrimination, anti-harassment, fraud/phishing and false-vacancy policies are required. [BIZ]
- **Accessibility:** WCAG 2.2 AA is the proposed web target (`OPEN-009`); semantic HTML, keyboard access, visible focus, labels, accessible errors, contrast, reduced motion and no critical information by color alone. Android follows platform accessibility conventions. No conformance is claimed before testing.
- **Localization:** six locales (`pt-BR`, `en`, `de`, `es`, `fr`, `it`); locale-prefixed routes, switcher, browser suggestion without irreversible redirect, localized metadata/legal/transactional content, correct date/number/time formatting, `hreflang`, canonical URLs and per-locale sitemaps. Profile content is original-language with an indicator; no fabricated translation. Default locale is `OPEN-005`.
- **Misuse, abuse and affected groups:** harassment, spam, scraping, impersonation, fraudulent vacancies, discrimination in matching, and disclosure of a job search to a current employer. Controls: consent-gated contact, rate limits, block/report, moderation, private-by-default availability, explainable matching, audit and appeal paths. Non-users who are searched or contacted remain data subjects with rights.
- **Work and social impact:** the product affects professionals' opportunities; it must not reduce people to low-cost labor, must not guarantee outcomes, and must keep human responsibility in hiring decisions.

## Requirements and quality targets

### Functional requirements

| ID / kind | Requirement and reason | Source / parent | Priority / increment | Confirmation / lifecycle | Feature / acceptance / proof reference |
| --- | --- | --- | --- | --- | --- |
| REQ-001; functional | Professionals can register, authenticate, recover access and manage sessions securely. | [SPEC] REQ-PROD-003; [ARCH] | Must / INC-1 | Proposed | FEAT-002 / AC-002 / CHECK-P1 |
| REQ-002; functional | One person may hold multiple roles (professional, recruiter, company member) under one identity without duplicating private account data. | [CONV] | Must / INC-1 | Confirmed direction | FEAT-002 / AC-003 |
| REQ-003; functional | E-mail verification, security notifications and single-use expiring recovery tokens. | [SPEC] | Must / INC-1 | Proposed | FEAT-002 / AC-002 |
| REQ-004; functional | A user can export their data and request account deletion subject to recorded retention obligations. | [SPEC] REQ-PROD-019; LGPD | Must / INC-1 | Proposed | FEAT-003 / AC-019 |
| REQ-005; functional | A professional can create, edit, preview, publish, unpublish and update their profile. | [SPEC] REQ-PROD-004 | Must / INC-1 | Proposed | FEAT-002 / AC-003, AC-004 |
| REQ-006; functional | The public profile presents headline, summary, roles, seniority, skills, experience, languages, portfolio/external links, coarse location and optional portfolio evidence. | [BIZ][SPEC] REQ-PROD-005/009 | Must / INC-1 | Confirmed fields; structure proposed | FEAT-002 / AC-005 |
| REQ-007; functional | Private fields (login e-mail, telephone, legal name, exact address, private expectations, notes, consent, audit) are never public. | [SPEC] REQ-PROD-006 | Must / INC-1 | Confirmed | FEAT-003 / AC-006 |
| REQ-008; functional | The professional controls one of six availability postures and its visibility scope; approved coarse public indicator optional. | [BIZ][SPEC] REQ-PROD-026/034 | Must / INC-1 | Proposed | FEAT-003 / AC-024 |
| REQ-009; functional | Opportunity preferences (role, skills, arrangement, geography, language, engagement type, optional compensation) are private by default and independently visible per scope. | [SPEC] REQ-PROD-027 | Must / INC-1 | Proposed | FEAT-003 / AC-024 |
| REQ-010; functional | Skills and roles use a normalized taxonomy with stable IDs; seniority uses the agreed ladder. | [ARCH][BIZ] | Must / INC-1 | Proposed | FEAT-002 / CHECK-P2 |
| REQ-011; functional | Profile freshness is displayed and the professional can reconfirm or update it; reminders are candidate-controlled. | [SPEC] REQ-PROD-018 | Should / INC-1 | Proposed | FEAT-002 / AC-052 |
| REQ-012; functional | Profile content may remain in its original language with a language indicator; no translation is fabricated. | [BIZ][SPEC] | Should / INC-1 | Proposed | FEAT-009 / AC-005 |
| REQ-013; functional | Public directory and public profile pages are server-rendered; public profiles are indexable only when the professional published publicly and the indexing policy is approved. | [BIZ][SPEC] REQ-PROD-001/015 | Must / INC-1 | Proposed; indexing `Pending` (`OPEN-007`) | FEAT-001 / AC-001, AC-015 |
| REQ-014; functional | Search supports keyword and structured filters: role, skill/technology, seniority, language, location granularity and only the availability the candidate permitted. | [SPEC] REQ-PROD-007/008 | Must / INC-1 | Proposed | FEAT-001 / AC-007 |
| REQ-015; functional | Search/facets/autocomplete/counts/errors never reveal private or unpublished data. | [SPEC] | Must / INC-1 | Confirmed intent | FEAT-001 / AC-007, AC-009 |
| REQ-016; functional | SEO: localized URLs, canonicals, `hreflang`, per-language sitemaps, structured data and cache invalidation after privacy changes or unpublishing. | [BIZ][SPEC] | Must / INC-1 | Proposed | FEAT-009 / AC-015, AC-016 |
| REQ-017; functional | Companies have an institutional page with identity, activity, technologies and hiring context. | [BIZ][SPEC] CAP-C-001 | Must / INC-1 | Proposed | FEAT-004 / AC-030 |
| REQ-018; functional | Any recruiter initiating or receiving contact discloses identity and company affiliation; a verification level, when present, is explicit and badges state their scope. | [BIZ][SPEC] CAP-C-002 | Must (disclosure) / Should (verification) / INC-1 | Proposed | FEAT-008 / AC-032 |
| REQ-019; functional | Professionals can follow companies and express interest without an open vacancy. | [BIZ][SPEC] REQ-PROD-028 | Must / INC-1 | Confirmed | FEAT-004 / AC-025 |
| REQ-020; functional | Company talent-community opt-in is distinct from following and can be withdrawn. | [SPEC] REQ-PROD-033 | Should / INC-1 | Proposed | FEAT-004 / AC-030 |
| REQ-021; functional | A contact request carries sender identity, organization, purpose, role/opportunity context and a reason; no automatic sending from templates. | [BIZ][SPEC] REQ-PROD-030 | Must / INC-1 | Confirmed | FEAT-005 / AC-027 |
| REQ-022; functional | Consent states accept, decline, ignore, block, report and withdraw are enforced; decline/block/withdrawal stops messaging, including block after an accepted conversation. | [SPEC] REQ-PROD-031 | Must / INC-1 | Proposed | FEAT-005 / AC-028 |
| REQ-023; functional | Basic bilateral messaging is available without per-message charge or credits. | [BIZ][SPEC] REQ-PROD-025 | Must / INC-1 | Confirmed | FEAT-005 / AC-023 |
| REQ-024; functional | Anti-spam controls: rate limits, quotas, blocking, reporting, moderation and audit. | [SPEC] REQ-PROD-035 | Must / INC-1 | Confirmed | FEAT-008 / AC-032 |
| REQ-025; functional | A professional can initiate contact with a company/recruiter through an approved contextual route and choose what to share. | [SPEC] REQ-PROD-029 | Must / INC-1 | Confirmed | FEAT-005 / AC-026 |
| REQ-026; functional | A professional can mute/pause outreach and notifications without deleting the profile or losing history. | [SPEC] REQ-PROD-040 | Should / INC-1 | Proposed | FEAT-003 / AC-037 |
| REQ-027; functional | Guided networking offers editable prompts, etiquette and follow-up help without automatic sending or aggressive gamification. | [SPEC] REQ-PROD-032 | Should / INC-1 | Confirmed as intent | FEAT-005 / AC-029 |
| REQ-028; functional | Notification and an inbox/history cover contact requests, messages, follows and system events, with preferences. | [SPEC] REQ-PROD-042 | Must / INC-1 | Proposed | FEAT-005 / AC-042 |
| REQ-029; functional | Free career resources (profile/CV guidance, English practice, interview preparation) are available with clear limits. | [BIZ][SPEC] REQ-PROD-014/051 | Should / INC-1 basic; INC-3 full | Confirmed as strategic intent | FEAT-011 / AC-012 |
| REQ-030; functional | AI-assisted resources disclose provider use and retention, are labeled as guidance, never invent experience, never auto-send, and enforce quotas, size limits and failure states. | [SPEC] | Should / INC-1 basic | Proposed | FEAT-011 / AC-012, AC-013 |
| REQ-031; functional | A company submits a structured recruitment-service request (role, seniority, skills, location, work model, language, timeline, engagement scope). | [BIZ][SPEC] REQ-PROD-044 | Must / INC-1 | Proposed | FEAT-007 / AC-040 |
| REQ-032; functional | Authorized operators run engagements through qualification, brief approval, sourcing, consent, screening, shortlist, interviews, offer and closure with auditable transitions. | [BIZ][SPEC] REQ-PROD-045 | Must / INC-1 | Proposed | FEAT-007 / AC-041 |
| REQ-033; functional | Commercial scope and agreed fee basis are recorded per engagement; no price is published as a product rule before approval. | [SPEC] REQ-PROD-037 | Must / INC-1 | Proposed | FEAT-007 / AC-033 |
| REQ-034; functional | A candidate's non-public data is shared with a named client for a stated role/purpose only after explicit scoped authorization; withdrawal stops future access where technically/legally possible. | [SPEC] REQ-PROD-047 | Must / INC-1 | Confirmed in principle | FEAT-007 / AC-043 |
| REQ-035; functional | The UX, terms and communications distinguish free platform capabilities from paid human services. | [SPEC] REQ-PROD-041 | Must / INC-1 | Confirmed | FEAT-007 / AC-039 |
| REQ-036; functional | Recruiters can create workspace-isolated private lists and notes with access control. | [SPEC] REQ-PROD-049 | Should / INC-2 | Proposed | FEAT-008 / AC-045 |
| REQ-037; functional | Companies can publish opportunities with transparent structured fields and manage their lifecycle. | [BIZ][SPEC] REQ-PROD-048 | Should / INC-2 | Proposed | FEAT-008 / AC-044 |
| REQ-038; functional | Vacancy search and applications are a distinct workflow from relationship/networking state. | [SPEC] REQ-PROD-053 | Should / INC-2 | Proposed | FEAT-008 / AC-049 |
| REQ-039; functional | Moderation handles reports, blocks and suspensions with an auditable case lifecycle and appeal route. | [SPEC] REQ-PROD-011 | Must / INC-1 | Proposed | FEAT-008 / AC-010 |
| REQ-040; functional | Verification records issuer, scope and date for e-mail, identity, company domain, recruiter affiliation or credentials; unverified claims are not presented as verified. | [SPEC] REQ-PROD-055 | Should / INC-1 | Proposed | FEAT-008 / AC-051 |
| REQ-041; functional | Privileged actions produce an audit event with actor, action, target, time and correlation ID. | [ARCH][SPEC] | Must / INC-1 | Proposed | FEAT-008 / AC-010 |
| REQ-042; functional | The public experience supports six locales end to end. | [BIZ][SPEC] REQ-PROD-002 | Must / INC-1 | Confirmed | FEAT-009 / AC-001, AC-016 |
| REQ-043; functional | Web is responsive; the Android client uses the same backend and business rules for its supported journeys. | [ARCH][SPEC] REQ-PROD-016 | Must / INC-1 foundation; Android launch timing `OPEN-010` | Proposed | FEAT-010 / AC-014 |
| REQ-044; functional | The MCP server exposes authorized TechDir capabilities to agents through the same application services and security model as the API. | [ARCH][CONV] | Should / INC-4 (basic surface may land earlier) | Proposed | FEAT-010 / CHECK-P6 |
| REQ-045; functional | Desktop and browser-extension clients consume the shared Rust/TS core where justified; first launch does not depend on them. | [ARCH] | Could / INC-4 | Proposed | FEAT-010 / CHECK-P6 |
| REQ-046; functional | Where useful, clients can read cached content and queue actions offline with deterministic sync, conflict and deduplication rules. | [ARCH] | Could / INC-4 | Proposed | FEAT-010 / CHECK-P6 |
| REQ-047; functional | Explainable matching may be introduced only with documented criteria, bias evaluation and human oversight; it never makes hiring decisions. | [ARCH][BIZ] | Could / INC-5 | Proposed | FEAT-008 / CHECK-P5 |
| NFR-001; quality | Public pages are responsive and usable on the supported browser/device matrix. | [SPEC] | Must / INC-1 | Proposed | FEAT-009 / CHECK-P4 |
| NFR-002; quality | Public pages are server-rendered with correct SEO metadata and indexation controls. | [SPEC] | Must / INC-1 | Confirmed intent | FEAT-009 / AC-015 |
| NFR-003; quality | Public responses, HTML, metadata, caches, logs and errors exclude private contact data. | [SPEC] | Must / INC-1 | Confirmed | FEAT-003 / AC-006 |
| NFR-004; quality | All six locales are supported with translation-completeness checks. | [SPEC] | Must / INC-1 | Confirmed | FEAT-009 / AC-001 |
| NFR-005; quality | Web, Android and other clients use the same backend business rules. | [SPEC] | Must / INC-1 | Confirmed | FEAT-010 / AC-014 |
| NFR-006; quality | Services are containerized with reproducible builds. | [ARCH][SPEC] | Must / INC-1 | Confirmed | PROOF / CHECK-O1 |
| NFR-007; quality | Committed SQLite data survives container replacement. | [SPEC] | Must / INC-1 | Proposed | PROOF / AC-017 |
| NFR-008; quality | Backup and restore are tested before launch; RPO/RTO are approved. | [SPEC] | Must / INC-1 | Proposed; values `OPEN-012` | PROOF / AC-018 |
| NFR-009; quality | Accessibility targets WCAG 2.2 AA for web, subject to owner approval and test scope. | [SPEC] | Must / INC-1 | Proposed | PROOF / AC-020 |
| NFR-010; quality | No secrets or unnecessary personal data in logs. | [SPEC] | Must / INC-1 | Proposed | PROOF / CHECK-S2 |
| NFR-011; quality | Abuse-prone endpoints are rate-limited. | [SPEC] | Must / INC-1 | Proposed | PROOF / AC-032 |
| NFR-012; quality | Performance objectives are baselined and measured before numeric SLOs are approved. | [SPEC] | Must / INC-1 | Pending baseline | PROOF / performance evidence |
| NFR-013; quality | API and client compatibility follow the published OpenAPI contract with explicit versioning and deprecation. | [ARCH] | Must / INC-1 | Proposed | PROOF / CHECK-C1 |
| NFR-014; quality | Security controls: Argon2id, secure sessions with rotation/revocation, CSRF, CORS, input validation, payload limits, CSP/headers, audit, dependency scanning and threat modeling. | [ARCH][SPEC] | Must / INC-1 | Proposed | PROOF / CHECK-S1 |
| NFR-015; quality | Privacy/data-subject rights (access, export, correction, deletion, consent withdrawal) are operational, not only declared. | [SPEC][BIZ] | Must / INC-1 | Proposed | PROOF / AC-019 |
| NFR-016; quality | Client-safe crates never depend on server-only crates; the boundary is verified by builds and dependency checks. | [ARCH] | Must / INC-1 | Proposed | PROOF / CHECK-P1 |
| NFR-017; quality | Shared Rust integration is measured (FFI cost, latency, memory) before optimizing. | [ARCH] | Should / INC-1 | Proposed | PROOF / performance evidence |

### Quality targets

| ID | Attribute / user journey | Target and applicable baseline or basis | Workload, platform, and measurement window | Proof reference |
| --- | --- | --- | --- | --- |
| NFR-012 | Public directory/search latency | Baseline first; target approved after measurement | Representative profile counts, filter combinations, cold/warm cache, mobile and desktop | PROOF performance record |
| NFR-008 | Backup/restore | RPO/RTO approved before launch; restore drill passes | Production-like dataset, isolated environment | PROOF restore record |
| NFR-009 | Accessibility | WCAG 2.2 AA proposed | Core public, profile, contact, privacy and service journeys; automated + manual | PROOF accessibility record |
| NFR-014 | Auth/security | No critical/high unresolved finding at release; threat model reviewed | All public/private boundaries | PROOF security record |

## Feature specifications

### FEAT-001 - Public directory, profile and search

- **Feature ID and title:** FEAT-001, public discovery.
- **Purpose and requirement references:** REQ-013, REQ-014, REQ-015; JRN-002.
- **Useful slice:** an anonymous visitor opens a localized directory, searches and reads one public profile - the first independently useful product outcome.
- **Actors and permissions:** ACT-ANON and any signed-in user; public projection only.
- **Preconditions, inputs, postconditions:** a published profile exists; inputs are keyword and allowlisted filters; output is a paginated public list and a public profile page.
- **Main journey:** open `/{locale}` -> directory -> filter/search -> scan result summaries -> open profile -> use candidate-published links.
- **Alternative and failure journeys:** empty result explains how to broaden; invalid filter returns a safe validation message; unpublished/suspended profile returns a neutral not-found (no existence leak); rate limit returns a retryable error.
- **Business rules and state transitions:** only `published` profiles with moderation clearance and public visibility appear; query-time or safely invalidated projection re-checks visibility.
- **Interface behavior:** accessible headings, filter labels, pagination, stable order; server-rendered primary content.
- **UI states:** initial, loading (progressive), empty, populated, error, rate-limited, stale/offline where cached.
- **Content and design:** design tokens; no brand-scale color names in components; exact copy is draft until approved.
- **Navigation and interaction:** locale switch preserves the equivalent page; deep link to a profile; back restores query.
- **First use and activation:** no account required for public browsing unless abuse controls require otherwise.
- **Feature lifecycle and availability:** INC-1; public.
- **Acceptance criteria:**
  - `AC-001` Given a supported locale, when an anonymous visitor opens the home and directory, then navigation, labels, dates/numbers and metadata are in that locale and no private data is rendered.
  - `AC-007` Given a query with accents/mixed case/partial skill names and a combination of filters, when the visitor searches, then results contain only matching public profiles with documented normalization and predictable AND/OR semantics.
  - `AC-009` Given a guessed internal identifier, alternate locale, query parameter or cached response, when a visitor tries to read a non-public profile or private field, then no private data or existence oracle is returned.
- **Dependencies and unresolved decisions:** taxonomy seed, search architecture spike (`OPEN-006`), public indexing policy (`OPEN-007`).

### FEAT-002 - Account and professional profile

- **Feature ID and title:** FEAT-002, identity and living profile.
- **Purpose and requirement references:** REQ-001, REQ-002, REQ-003, REQ-005, REQ-006, REQ-010, REQ-011.
- **Useful slice:** a professional registers, verifies e-mail, creates and previews a profile, then publishes it.
- **Actors and permissions:** ACT-PRO; own data.
- **Preconditions, inputs, postconditions:** account; required minimal fields; preview of exactly public fields; publication state.
- **Main journey:** register -> verify -> accept terms/privacy -> fill profile -> preview in >=1 locale -> publish -> edit/unpublish/export/delete request.
- **Alternative and failure journeys:** duplicate e-mail handled without enumeration; weak password rejected with guidance; expired verification resent; concurrent edit detected as conflict; unpublished profile removed from public routes within the cache window.
- **Business rules:** one identity may hold several roles; canonical taxonomy IDs; required fields minimal; optional sensitive fields are not mandatory.
- **Interface behavior:** accessible forms with field-level errors; autosave or explicit save behavior is defined; no dark patterns in publication/deletion.
- **UI states:** draft, incomplete, preview, submitting, published, hidden, suspended, deleted-requested.
- **Acceptance criteria:**
  - `AC-002` Given a new user, when they register, verify and recover access through the approved flow, then each step is secure, rate-limited and observable.
  - `AC-003` Given a signed-in professional, when they create and preview a profile, then the preview shows exactly the fields that will become public before publication.
  - `AC-004` Given a published profile, when the owner unpublishes or edits visibility, then the origin denies public access immediately and public search/profile/route/sitemap/cache reflect it within the approved invalidation window, or fail closed if invalidation fails.
  - `AC-005` Given a published profile, when a visitor reads it, then only approved public fields and links appear, with external links labeled as candidate-provided.
  - `AC-052` Given a stale profile, when the freshness window elapses, then the professional is reminded and can reconfirm without exposing their job-search intent.
- **Dependencies and unresolved decisions:** mandatory fields (`OPEN-004`), auth method (`OPEN-001`), profile translation policy (`OPEN-005`).

### FEAT-003 - Privacy, availability and data control

- **Feature ID and title:** FEAT-003, privacy and availability.
- **Purpose and requirement references:** REQ-007, REQ-008, REQ-009, REQ-026, NFR-003, NFR-015.
- **Useful slice:** a professional chooses what is public, what recruiters may see and what stays private, and can withdraw.
- **Actors and permissions:** ACT-PRO, ACT-RECRUITER (only scoped views), ACT-ADMIN (audited).
- **Main journey:** open privacy settings -> see field classification -> set availability posture and scope -> set preferences -> preview -> save -> withdraw/change any time.
- **Alternative and failure journeys:** tightening visibility propagates quickly; cache invalidation failure alerts operators and fails closed for affected routes; export/deletion requests are acknowledged and tracked.
- **Business rules:** `INV-001`, `INV-003`, `INV-007`; availability private by default; a public coarse indicator is optional and never a precise job-search signal.
- **Acceptance criteria:**
  - `AC-006` Given a fixture with all private contact fields populated, when public API, HTML, metadata, JSON-LD, sitemaps, search facets, caches, logs and errors are inspected, then none contains them.
  - `AC-019` Given an export/deletion request, when it is processed, then the user receives a record of the scope, timeline and legal-retention exceptions, and the action is audited.
  - `AC-024` Given a professional, when they set or change posture/preferences and scopes, then every surface exposes only the selected scope; withdrawal blocks future access at the origin immediately and cached public copies are invalidated within the approved window.
  - `AC-031` Given an availability posture, when public HTML/API/facets/sitemaps/caches/logs/metadata are inspected, then it never appears beyond the selected scope; hidden/private postures are indistinguishable from absence.
  - `AC-037` Given a professional who mutes outreach, when messages arrive, then limits apply while membership, follows and history remain.
- **Dependencies and unresolved decisions:** exact visibility scopes (`OPEN-004`, `OPEN-011`), retention limits (`OPEN-012`).

### FEAT-004 - Company pages, following and interest

- **Feature ID and title:** FEAT-004, company relationship surface.
- **Purpose and requirement references:** REQ-017, REQ-019, REQ-020; JRN-010.
- **Useful slice:** a company publishes a page; a professional follows or expresses interest with no vacancy; both sides see the relationship.
- **Actors and permissions:** ACT-COMPANY-ADMIN, ACT-RECRUITER, ACT-PRO.
- **Main journey:** company creates page -> professional discovers -> follows or expresses interest -> company sees consented aggregate/individual signals -> professional can unfollow/withdraw.
- **Alternative and failure journeys:** unverified company pages are labeled; blocked/withdrawn users cannot be contacted; a company cannot export community members beyond consent.
- **Business rules:** follow != talent-community opt-in != interest != contact request.
- **Acceptance criteria:**
  - `AC-025` Given no open vacancy, when a professional follows or expresses interest, then the company receives only consent-allowed information and a notification.
  - `AC-030` Given a talent-community member, when they withdraw or unfollow, then company access stops according to policy while historical records follow retention.
- **Dependencies and unresolved decisions:** company verification levels (`OPEN-011`), talent-community privileges.

### FEAT-005 - Consent-based contact and messaging

- **Feature ID and title:** FEAT-005, bilateral communication.
- **Purpose and requirement references:** REQ-021..REQ-028; JRN-008, JRN-009.
- **Useful slice:** a recruiter with a verified e-mail account and disclosed company affiliation sends one contextual request; a professional accepts and replies; no private contact is revealed.
- **Actors and permissions:** ACT-PRO, ACT-RECRUITER, ACT-COMPANY-ADMIN. Sending a request requires an authenticated, e-mail-verified account (`L1`) with disclosed company affiliation (`L2`); a verification badge is separate (`REQ-018`). Seeing recruiter-scoped availability is a different permission: it requires the trust level approved in `OPEN-011` (conservatively `L3`) — `L1` sending rights never widen visibility.
- **Main journey:** sender chooses recipient -> writes context/reason -> preview -> send -> recipient sees identity/org/purpose -> accepts, declines, ignores, blocks or reports -> accepted opens conversation -> either participant can block/report later.
- **Alternative and failure journeys:** rate limit; duplicate request; recipient unavailable; withdrawn request; abusive content reported; notification failure does not duplicate the send (idempotency); block during an accepted conversation.
- **Business rules:** consent states enforced; declined/blocked cannot continue; a block ends an accepted conversation immediately; a report does not silently unblock or block but enters moderation; an ignored request cannot be re-sent without recipient opt-in or the cooldown approved in `OPEN-003`; withdrawal stops future access, not already-delivered content; no template auto-send; messages are not publicly indexable.
- **Acceptance criteria:**
  - `AC-023` Given professional and company test accounts, when they complete discovery, following, interest, one request and one basic reply, then none requires payment, subscription or credits.
  - `AC-026` Given a professional initiating contact, when they choose shared profile information, then the company sees only that scope and the status is visible.
  - `AC-027` Given a recruiter request, when the recipient reads it, then identity, organization, purpose and context are displayed before any conversation.
  - `AC-028` Given a declined/blocked/withdrawn request, when the sender tries to continue, then messaging is denied and the attempt is auditable; after an accepted conversation, either participant can block or report at any time, a block ends messaging immediately, and a report is reviewed without silently unblocking. Reports and rate limits are actionable.
  - `AC-029` Given guided networking, when a prompt/template is offered, then it is editable and never sent automatically.
  - `AC-042` Given a new event, when the user opens notifications/inbox, then they see its state and can adjust preferences.
- **Dependencies and unresolved decisions:** first-contact policy (`OPEN-003`), messaging limits and retention (`OPEN-012`).

### FEAT-006 - Moderation, verification and administration

- **Feature ID and title:** FEAT-006, trust and safety operations.
- **Purpose and requirement references:** REQ-018, REQ-024, REQ-039, REQ-040, REQ-041.
- **Useful slice:** a report becomes a case, a moderator decides with a reason, and the action is audited.
- **Actors and permissions:** ACT-PRO, ACT-RECRUITER, ACT-MODERATOR, ACT-ADMIN.
- **Main journey:** report -> case -> triage -> evidence -> decision (no action, warn, hide, suspend, escalate) -> notification and appeal -> audit.
- **Alternative and failure journeys:** malicious reports are bounded; an appeal can reverse; a suspended user cannot bypass via alternate routes.
- **Acceptance criteria:**
  - `AC-010` Given a moderator, when they act on a profile, then the role is required and an audit record with actor/target/reason exists; an unauthorized role is denied.
  - `AC-032` Given abuse scenarios, when limits, blocks, reports and moderation are exercised, then the controls hold and account enumeration is not enabled.
  - `AC-051` Given a badge or label, when displayed, then its issuer, date and scope are visible and self-claims are not shown as verified.
- **Dependencies and unresolved decisions:** verification evidence (`OPEN-011`), moderation SLA (`OPEN-013`).

### FEAT-007 - Recruitment service intake and engagement

- **Feature ID and title:** FEAT-007, service operation.
- **Purpose and requirement references:** REQ-031..REQ-035; JRN-011.
- **Useful slice:** a company submits a brief; an operator qualifies and records it; nothing is promised until a contract exists.
- **Actors and permissions:** ACT-COMPANY-ADMIN, ACT-RECRUITER, ACT-OPERATOR, ACT-ADMIN.
- **Main journey:** intake form -> lead record -> qualification -> brief/scorecard -> commercial agreement -> sourcing -> consent -> screening -> shortlist -> interviews -> offer/closure -> follow-up.
- **Alternative and failure journeys:** incomplete brief rejected with guidance; duplicate submission idempotent; candidate withdraws before sharing; client cancels; operator unavailable; no candidate contact is exposed in the public form.
- **Business rules:** no guarantee of hire; provenance labels; scoped consent; client isolation.
- **Acceptance criteria:**
  - `AC-033` Given an engagement, when it advances, then an auditable brief, scope, authorized operator and consent record exist before candidate data sharing; closure records outcome and fee basis.
  - `AC-039` Given public/pricing copy and authenticated flows, when compared, then free network capabilities are visibly separate from paid human services and no core network feature is gated.
  - `AC-040` Given a company, when it submits a service request, then validation, status and assigned owner are visible and trackable.
  - `AC-041` Given an authorized operator, when they change an engagement state, then actor, time, reason and evidence are recorded; an unauthorized role cannot change commercial or consent state.
  - `AC-043` Given a candidate, when a named client/role wants non-public data, then nothing is shared before scoped authorization and withdrawal is honored for future access where possible.
- **Dependencies and unresolved decisions:** fee model (`OPEN-002`), disclosure matrix (`OPEN-011`), legal review (`OPEN-014`).

### FEAT-008 - Opportunities, applications and recruiter workspace

- **Feature ID and title:** FEAT-008, recruitment workspace.
- **Purpose and requirement references:** REQ-036..REQ-038, REQ-047; JRN-011.
- **Useful slice:** a company publishes one transparent opportunity; a professional applies; the company tracks it without gaining private data.
- **Actors and permissions:** ACT-COMPANY-ADMIN, ACT-RECRUITER, ACT-PRO.
- **Main journey:** create vacancy -> structured fields -> publish -> professional searches -> applies -> status tracking -> company pipeline (list, note) -> outcome.
- **Alternative and failure journeys:** invalid salary range; expired vacancy; duplicate application idempotent; withdrawn application; workspace isolation.
- **Business rules:** application != contact request; salary transparency when known; no pay-to-rank.
- **Acceptance criteria:**
  - `AC-044` Given a vacancy, when published, then structured work/compensation conditions are shown and unknown values are explicit rather than silently omitted.
  - `AC-045` Given two workspaces, when one creates lists/notes, then the other cannot read them.
  - `AC-049` Given a professional, when they network without applying or apply without accepting unrelated networking, then both states remain distinct.
- **Dependencies and unresolved decisions:** vacancy policy (`OPEN-016`), recruiter workspace scope.

### FEAT-009 - Localization, accessibility and SEO

- **Feature ID and title:** FEAT-009, inclusive global surface.
- **Purpose and requirement references:** REQ-012, REQ-016, REQ-042, NFR-001, NFR-002, NFR-004, NFR-009.
- **Useful slice:** the public directory/profile works in six locales with metadata and keyboard navigation.
- **Actors and permissions:** all public users; content editor.
- **Main journey:** detect/suggest locale -> open page -> switch locale -> navigate by keyboard/screen reader -> legal/transactional content localized.
- **Alternative and failure journeys:** missing translation falls back safely and visibly; no irreversible redirect; private pages are `noindex`.
- **Acceptance criteria:**
  - `AC-015` Given a public page, when crawled, then it has localized title, description, canonical, language metadata, `hreflang` consistency and sitemap membership.
  - `AC-016` Given a locale switch, when the equivalent translation exists, then the corresponding page opens; otherwise a safe, labeled fallback is shown.
  - `AC-020` Given keyboard-only and screen-reader users, when they complete core directory/profile/privacy/service journeys, then they can do so within the approved accessibility scope.
- **Dependencies and unresolved decisions:** default locale (`OPEN-005`), WCAG scope (`OPEN-009`), translation review.

### FEAT-010 - Shared Rust core and multiplatform clients

- **Feature ID and title:** FEAT-010, multiplatform foundation.
- **Purpose and requirement references:** REQ-043..REQ-046, NFR-005, NFR-016, NFR-017.
- **Useful slice:** one real client-safe domain operation runs natively (Desktop), through WASM (Web/extension) and through UniFFI (Android), with the same result.
- **Actors and permissions:** developers/agents; end users of each client.
- **Main journey:** choose one operation with real product value (validation/normalization or profile/search rules) -> tests in Rust -> native consumer -> WASM consumer -> UniFFI consumer -> measure integration cost.
- **Alternative and failure journeys:** platform unavailable -> mark unverified, do not fake parity; FFI overhead too high -> batch API; server-only dependency attempted from client-safe crate -> build fails.
- **Business rules:** share logic, not runtime; never duplicate business authority; the server remains authoritative.
- **Acceptance criteria:**
  - `AC-014` Given a profile/visibility mutation, when Web and Android refresh, then they show consistent state for the Android journeys declared supported; if Android parity is unavailable, AC-014 is `Unverified` for Android - never `Pass` by declaring the platform unavailable.
  - `CHECK-P1` At least one client-safe crate has tests and is consumed by native, WASM and UniFFI targets; dependency boundaries are verified.
  - `CHECK-P6` MCP handshake and tool authorization are verified on the selected transport when included; Desktop/extension do not block first launch.
- **Dependencies and unresolved decisions:** which first operation; Android launch timing (`OPEN-010`); MCP transport.

### FEAT-011 - AI-assisted career resources

- **Feature ID and title:** FEAT-011, free career preparation with bounded AI.
- **Purpose and requirement references:** REQ-029, REQ-030; JRN-005.
- **Useful slice:** one resource (e.g., English practice or profile/CV feedback) with disclosure, a quota and a safe failure state.
- **Actors and permissions:** ACT-PRO only; optional for the product and never required for profile creation or directory access.
- **Preconditions, inputs, postconditions:** account, accepted AI terms, per-user quota, input size limit; output is guidance saved only if the user chooses.
- **Main journey:** choose resource -> read what is sent/retained and what is not guaranteed -> submit minimal input -> receive labeled suggestions -> review/edit -> optionally apply to their own profile.
- **Alternative and failure journeys:** provider timeout, refusal, invalid output, quota exhausted, oversized input, injection text in input; each yields a clear recoverable state without corrupting data or leaking other users' data.
- **Business rules:** no invented experience/qualifications/achievements; candidate reviews every generated statement; no automatic send or publication; no training on content unless separately and explicitly authorized; minimize and redact contact data; per-user and global cost ceilings.
- **Interface behavior:** AI content visually labeled; edit controls; explain limits; no dark pattern that pressures acceptance.
- **Acceptance criteria:**
  - `AC-012` Given a professional using a free AI resource, when it runs, then no payment is required, provider/retention/limits are disclosed, and the output is labeled guidance that the user must review.
  - `AC-013` Given a provider timeout, refusal, quota exhaustion or invalid output, when it occurs, then the user sees a recoverable error, no partial state is corrupted, and no input or other-user data leaks.
- **Dependencies and unresolved decisions:** AI provider, quotas and cost ceiling (`OPEN-020`); retention (`OPEN-012`).

## Product rules and amendments

- The six locales are confirmed by plan A and the legacy spec; plan B prefers quality-reviewed expansion. This change keeps six as the product requirement and records translation quality as a gate (`OPEN-005`).
- Android is part of the monorepo architecture and shared-binding proof from INC-1, while its full product parity may follow the web launch. This reconciles the architecture with the business plan's evidence-gated Android scope; the exact launch parity is `OPEN-010`.
- The legacy `AGENTS.log` prompt-logging mandate conflicts with the PentaPRO guidance against mandatory prompt logging and creates privacy risk. It is recorded as `OPEN-022` (`DEC-021`); until the owner decides otherwise, no prompt log is installed.
