# DevDir --- Especificação PentaPRO

**Developers Directory · devdir.com.br**\
**Versão:** 0.4.0-draft · **Data:** 2026-12-11\
**Estado:** Expanded strategic, service-catalogue and product specification; formal owner approval and validation gates remain open\
**Idioma deste artefato:** Inglês técnico conforme convenção atual do
PentaPRO; explicações e decisões pendentes registradas em português
quando necessário.

> Este documento é uma especificação inicial completa em nível de
> produto e arquitetura, construída a partir das decisões fornecidas
> pelo responsável, do contexto recuperado das conversas anteriores, da
> estrutura atual da skill `penta-pro` no repositório PentaPRO e da
> inspeção das referências públicas indicadas. Não representa aprovação
> final, conformidade legal certificada, implementação executada ou
> evidência de testes.

## Controle documental

  -----------------------------------------------------------------------
  Campo                               Valor
  ----------------------------------- -----------------------------------
  Product                             DevDir --- Developers Directory

  Canonical domain                    `devdir.com.br`

  Product type                        Bilateral professional opportunity network +
                                      recruitment and intermediation services

  Platforms                           Responsive multilingual website +
                                      native Android application

  Specification method                PentaPRO: PRODUCT → PROJECT →
                                      PRODUCTION → PROOF → PROCESS

  Baseline                            Greenfield; no existing DevDir
                                      codebase inspected

  Specification state                 Proposed / Pending approval

  Owner                               Product owner (user)

  Primary market                      Brazilian technology professionals;
                                      companies and recruiters in Brazil
                                      and abroad

  Initial locales                     `pt-BR`, `en`, `de`, `es`, `fr`,
                                      `it`
  -----------------------------------------------------------------------

### Status vocabulary

-   **Confirmed:** explicitly stated by the product owner or directly
    established by an authoritative current project source.
-   **Proposed:** a recommended product or technical decision not yet
    explicitly approved.
-   **Pending:** a consequential decision requiring owner input or
    evidence.
-   **Deferred:** intentionally outside the initial delivery increment.
-   **Not applicable:** screened and found irrelevant to this product or
    increment.

### PentaPRO rules applied

1.  Keep the five pillars; do not create a sixth pillar.
2.  Maintain one authoritative home for each requirement and use stable
    IDs and links.
3.  Distinguish requirements, constraints, decisions, assumptions, risks
    and evidence.
4.  Every material requirement must have an observable acceptance
    criterion and a verification reference.
5.  Unexecuted checks remain `Not run`, `Not observed` and `Unverified`.
6.  A successful build or test does not constitute product acceptance.
7.  Keep the active change separate from the maintained baseline until
    the owner explicitly accepts the verified result.
8.  The six active-change records are `change.md`, `product.md`,
    `project.md`, `production.md`, `proof.md` and `process.md`. This
    consolidated document is a readable draft, not a claim that those
    repository files have been initialized.
9.  The initial specification is presented in PRODUCT → PROJECT →
    PRODUCTION → PROOF → PROCESS order. This is a presentation order,
    not a waterfall execution sequence.
10. All implementation and operational details must be reviewed against
    the current PentaPRO skill and relevant software profiles before
    implementation.

------------------------------------------------------------------------

# 1. PRODUCT

## 1.1 Product vision

DevDir is a free, multilingual bilateral professional opportunity network connecting Brazilian technology professionals with recruiters and companies in Brazil and worldwide. It supports continuous professional relationships before, during and after a hiring process, including periods when no vacancy or immediate hiring need exists. A searchable public professional directory is one discovery surface within this broader network, not the whole product.

Core networking, professional discovery, following companies, expressing interest, basic contact requests and essential communication are free for candidates and companies. The platform is not monetized through subscriptions, paywalls for messaging, paid access to ordinary networking, sale of personal data or paid candidate visibility. Revenue is generated primarily through company-contracted recruitment, talent sourcing/hunting, selection, recruitment coordination and intermediation services. Candidate career enablement and self-service resources remain free unless a separately contracted human service is explicitly offered and transparently described.

A structural mission is to increase the international visibility and opportunity access of Brazilian technology professionals. Profiles, skills, languages, work preferences and candidate-authorized availability should be understandable to employers abroad. International recruitment support may include sourcing, communication coordination and assistance navigating cross-border hiring; legal, tax, immigration, employment and contractor obligations require qualified jurisdiction-specific review.

**Product thesis:** as AI changes the economics and geography of
software creation, Brazilian professionals should be easier for global
employers to discover and engage. DevDir seeks to increase Brazil's
participation in the value and opportunities generated by the global
digital economy, rather than positioning Brazil only as a consumer of
technology.

## 1.2 Problem and opportunity

### Problems to address

-   Professional information is fragmented across LinkedIn, GitHub,
    GitLab, personal portfolios, résumé files and job platforms.
-   Recruiters need structured ways to find candidates by role, skills,
    seniority, location, language and work preferences.
-   Many Brazilian professionals have skills relevant to international
    employers but limited international visibility.
-   A profile on a general social network is not necessarily optimized
    as a searchable, structured talent record.
-   Candidates may need affordable guidance for international résumés,
    English communication, interviews and technical assessments.
-   Small companies and recruiters may need candidate discovery or
    sourcing support without purchasing a full recruitment platform.

### Product opportunity

Create a focused directory with a low barrier to entry, a strong public
profile page, useful filters, clear privacy controls, six-language
presentation and a service layer for organizations that need recruitment
support.

These are product hypotheses to validate; the specification does not
assert market size, conversion rates or guaranteed hiring outcomes.

## 1.3 Product principles

1.  **Free network access:** core discovery, profile maintenance, company following, interest expression, contact requests and basic networking must not require payment.
2.  **Professional discoverability:** profiles must be indexable and
    understandable by people and search engines where the professional
    has chosen public visibility.
3.  **Privacy by design:** personal contact details such as private
    email and telephone number are never exposed to public visitors or
    ordinary recruiter search.
4.  **Professional links over contact disclosure:** public profile pages
    may show links intentionally supplied by the professional, such as
    GitHub, GitLab, LinkedIn, personal website and portfolio.
5.  **Brazilian talent, global reach:** international discoverability and cross-border opportunity access are foundational, not later translation exercises.
6.  **Continuous bilateral relationships:** the network must remain useful when a professional is employed and when a company has no open vacancy.
7.  **Networking enablement:** teach and facilitate respectful, purposeful networking; do not assume users already know how to initiate or maintain professional relationships.
8.  **Service-funded, not access-funded:** revenue comes from professional recruitment/intermediation delivery, not charging for ordinary platform participation.
6.  **Candidate agency:** professionals control their profile
    visibility, public fields, links and availability.
7.  **Accessible and responsive:** essential journeys work on mobile,
    desktop, keyboard and assistive technologies.
8.  **Evidence over claims:** skills and experience are presented as
    professional-declared information unless a future verification
    program is explicitly introduced.
9.  **Human accountability:** AI-generated résumé or interview guidance
    is advisory; the candidate remains responsible for submissions and
    claims.
10. **Maintainable simplicity:** begin with a modular monolith and a
    small operational footprint; do not introduce distributed
    infrastructure without measured need.

## 1.4 Audiences, actors and stakeholders

  -----------------------------------------------------------------------
  Actor ID          Actor             Goals             Trust / access
                                                        boundary
  ----------------- ----------------- ----------------- -----------------
  ACT-CANDIDATE     Developer / IT    Create profile,   Owns own profile
                    professional      be discovered,    and personal data
                                      manage            
                                      visibility, use   
                                      free resources    

  ACT-RECRUITER     Recruiter /       Search public     Public profile
                    hiring            profiles and      data only; no
                    professional      shortlist         private contact
                                      relevant talent   data

  ACT-COMPANY       Employer / hiring Discover          Public search
                    organization      candidates and    plus explicitly
                                      request           contracted
                                      recruitment       service workflow
                                      services          

  ACT-ADMIN         DevDir            Moderate          Privileged,
                    administrator     profiles, manage  audited access
                                      taxonomies,       
                                      locales, abuse    
                                      and platform      
                                      operations        

  ACT-EDITOR        Content /         Maintain          Limited content
                    localization      translated        permissions
                    editor            interface and     
                                      educational       
                                      content           

  ACT-MENTOR        Career mentor /   Deliver           Only candidate
                    technical         contracted        information
                    reviewer          résumé, interview explicitly shared
                                      or technical      for the service
                                      preparation       
                                      services          

  ACT-ANONYMOUS     Public visitor    Browse directory  No account
                                      and public        required for
                                      profiles          public browsing
                                                        unless abuse
                                                        controls require
                                                        otherwise
  -----------------------------------------------------------------------

**Pending:** determine whether recruiters and companies need accounts
for advanced search, saved lists and service requests, or whether all
directory search remains public and anonymous.

## 1.5 Product scope and increments

### Increment 1 --- Bilateral network foundation (MVP)

**Proposed first usable increment; sequencing and scope require owner approval.**

-   Multilingual public website with six locales.
-   Searchable, filterable professional directory as the public discovery layer.
-   Candidate-controlled availability and opportunity preferences.
-   Company pages and company-following / professional-interest signals.
-   Bilateral, consent-based contact requests and basic messaging, subject to anti-abuse controls.
-   Guided networking prompts and simple relationship follow-up tools.
-   Free access to essential networking and discovery for both sides.
-   Public professional profile pages with selected professional links.
-   Candidate registration, authentication and profile management.
-   Profile visibility and contact privacy controls.
-   Administrative moderation and taxonomy management.
-   SEO, sitemap, metadata and localized URLs.
-   Basic service inquiry form for companies and candidates.
-   Native Android app providing the main candidate and discovery
    journeys.

### Increment 2 --- Recruitment service operations

-   Recruiter/company accounts and verified professional identities.
-   Internal DevDir recruitment CRM, candidate lists, notes and service pipeline.
-   Company intake, role qualification, sourcing, shortlist and placement workflows.
-   Candidate consent and controlled sharing of additional information during a specific recruitment engagement.
-   Recruiter/company self-service networking remains free; internal service-delivery tooling supports paid recruitment engagements.
-   Saved candidate lists and private notes.
-   Candidate shortlist and sourcing pipeline.
-   Structured company requests for recruitment, hunting and
    outsourcing.
-   Internal CRM-like workflow for service delivery.
-   Candidate consent and controlled sharing of additional information
    during a specific recruitment engagement.

### Increment 3 --- Candidate enablement

-   Free résumé review assistant.
-   Free English practice prompts and guided exercises.
-   Interview simulation and feedback.
-   Technical interview and coding-test preparation.
-   Resource library, templates and progress history.
-   Optional mentor-led paid services.

### Increment 4 --- International talent operations

-   International company acquisition and lead management.
-   Candidate opt-in for international opportunities.
-   Search and matching by language, time zone, work authorization and
    work arrangement.
-   Outsourcing/bodyshopping engagement workflows.
-   Multi-currency commercial operations if needed.
-   Additional integrations with ATS, calendars and communication tools,
    subject to approved scope.

### Explicit non-goals for initial increment

-   Becoming a general-purpose social network.
-   Hosting a full job board with employer-posted vacancies as a
    prerequisite for directory value.
-   Processing payroll or acting as employer of record.
-   Guaranteeing employment, salary, visa, contract or placement
    outcomes.
-   Publicly exposing private telephone numbers or email addresses.
-   Automatically scraping LinkedIn, GitHub or other platforms without
    an approved lawful and technically supported basis.
-   Treating AI assessments as definitive proof of a candidate's
    competence.
-   Building a distributed microservices architecture.
-   Requiring payment to create or browse a basic profile.

## 1.6 Core journeys

### JRN-001 --- Candidate onboarding and profile publication

1.  Candidate opens DevDir in a selected locale.
2.  Candidate creates an account and verifies control of the account's
    email address.
3.  Candidate accepts the applicable terms and privacy notices.
4.  Candidate enters professional identity, location, role, experience,
    skills, languages, work preferences and professional links.
5.  Candidate reviews the public profile preview in at least one locale.
6.  Candidate chooses visibility and publication status.
7.  System validates required fields and publishes the profile if
    moderation policy permits.
8.  Candidate can edit, unpublish, export or request deletion according
    to policy.

**Acceptance:** the candidate can preview exactly which fields are
public before publication; private contact fields are not included in
public API responses or rendered HTML.

### JRN-002 --- Recruiter discovers a professional

1.  Visitor opens the directory without an account.
2.  Visitor searches by keyword and applies supported filters.
3.  Results show concise, relevant profile summaries.
4.  Visitor opens a profile and sees professional information and
    explicitly published links.
5.  Visitor can follow professional links or use an approved service
    inquiry path.
6.  The system does not reveal private email or phone number.

**Acceptance:** search results and profile pages contain only public
fields; filters combine predictably; empty and no-result states explain
how to broaden a search.

### JRN-003 --- Candidate controls profile and privacy

Candidate edits profile fields, links, visibility, availability and
consent preferences. The system distinguishes private account data from
public professional data and makes the consequences of publication
clear.

**Acceptance:** changing a profile from public to hidden removes it from
public search and public profile access within the defined cache
invalidation window; search engines receive appropriate removal/noindex
behavior.

### JRN-004 --- Company requests recruitment support

1.  Company submits a service inquiry describing role, seniority,
    skills, location, language, work arrangement, hiring timeline and
    engagement type.
2.  DevDir acknowledges receipt without exposing candidate contact
    details.
3.  Internal staff qualifies the request and records follow-up.
4.  Candidate information is shared with the company only under an
    approved service workflow and with appropriate candidate
    authorization.

**Acceptance:** inquiry submission creates an auditable lead record; the
public form does not expose candidate contact information.

### JRN-005 --- Candidate uses free AI career resources

Candidate selects a resource such as English practice, résumé feedback,
interview simulation or technical-test preparation. The system explains
what information will be sent to an AI provider, what is retained and
what is not guaranteed.

**Acceptance:** the candidate can use the resource without paying; AI
output is labeled as guidance; sensitive information is minimized;
provider failure produces a safe and understandable error.

### JRN-006 --- Android candidate journey

Candidate signs in, views and edits profile, controls visibility,
browses directory, saves profiles or resources if supported, and
receives account/security notifications. Android uses the same backend
and business rules as the website.

**Acceptance:** web and Android show consistent account/profile state;
no business rule is implemented only in one client.

### JRN-007 --- Candidate maintains a continuous professional network relationship

1. Candidate sets an opportunity posture (not looking, open to conversation, actively looking, project-only or temporarily unavailable).
2. Candidate selects work preferences, target roles, technologies, work arrangement, geography, language and optional compensation expectations.
3. Candidate follows companies and selects whether to receive company updates or opportunity alerts.
4. Candidate may initiate a respectful contact request or express interest in a company even when no vacancy is listed.
5. Candidate can pause, expire or revise preferences at any time.

**Acceptance:** availability and preferences are candidate-controlled, have explicit visibility scopes, can be withdrawn, and do not expose private contact data.

### JRN-008 --- Recruiter initiates a consent-based relationship

1. Recruiter is associated with a verified company or disclosed recruiting organization.
2. Recruiter views only candidate-approved discovery fields and the candidate's contact posture.
3. Recruiter sends a contextual contact request stating identity, organization, purpose and (when relevant) role/opportunity details.
4. Candidate accepts, declines, blocks or reports the request.
5. A conversation opens only under the approved contact policy; declined requests cannot be used to continue messaging.

**Acceptance:** the candidate can identify who is contacting them and why; contact actions are rate-limited, auditable and enforce consent state.

### JRN-009 --- Candidate initiates contact with a company or recruiter

1. Candidate discovers or follows a company.
2. Candidate chooses a published contact route such as express interest, ask a question or request a conversation.
3. Candidate selects what profile information may be shared for this interaction.
4. Company/recruiter receives the request and can respond, decline or route it to an authorized team member.
5. Candidate can view the request status and withdraw it where operationally possible.

**Acceptance:** candidate-initiated networking is supported without requiring an open vacancy or paid account; shared information is scoped to the interaction.

### JRN-010 --- Company maintains a talent community without an open vacancy

1. Company maintains a public organization page and describes its work, technologies, culture and hiring context.
2. Professionals follow the company or opt in to its talent community.
3. Company publishes updates or events and may invite opted-in members to relevant opportunities.
4. Company cannot export or use member data beyond the consent and platform policy.

**Acceptance:** company following and opt-in are distinct; users can unfollow/withdraw; no private candidate list is exposed to unauthorized company users.

### JRN-011 --- DevDir delivers a recruitment engagement

1. Company submits a hiring brief and agrees to the applicable service scope and commercial terms.
2. DevDir qualifies the role, target market, compensation, selection stages and service expectations.
3. Authorized recruiter searches the network and other approved sources, then contacts candidates with contextual, consent-based outreach.
4. Candidate information is shared with the client only after the required candidate authorization.
5. DevDir coordinates screening, shortlist, interviews, feedback and closure; outcome and fee basis are recorded.

**Acceptance:** the engagement has an auditable client brief, agreed scope, candidate consent trail, stage history and closure record; no placement or hiring outcome is guaranteed.

### JRN-012 --- Candidate networks while employed

1. Candidate marks that they are not actively looking but are open to selected conversations or future opportunities.
2. Candidate chooses whether availability is private, visible to verified recruiters, or publicly displayed as a coarse indicator.
3. Candidate receives only relevant contacts and can mute, block or pause outreach.
4. Candidate continues using career resources, company follows and professional connections after employment changes.

**Acceptance:** the product does not equate employment with inactivity; the candidate can remain in the network without publicly signalling job search.

## 1.7 Functional requirements

Priority values: `Must`, `Should`, `Could`, `Won't in this release`.
Status is `Confirmed`, `Proposed` or `Pending`.

  ----------------------------------------------------------------------------
  ID                Requirement            Priority          Status
  ----------------- ---------------------- ----------------- -----------------
  REQ-PROD-001      The system shall       Must              Confirmed
                    provide a public                         
                    directory of Brazilian                   
                    software developers                      
                    and IT professionals.                    

  REQ-PROD-002      The system shall       Must              Confirmed
                    provide the interface                    
                    in English, Brazilian                    
                    Portuguese, German,                      
                    Spanish, French and                      
                    Italian from initial                     
                    release.                                 

  REQ-PROD-003      The system shall       Must              Proposed
                    support candidate                        
                    account creation,                        
                    authentication and                       
                    account recovery.                        

  REQ-PROD-004      The system shall allow Must              Proposed
                    a candidate to create,                   
                    edit, preview,                           
                    publish, unpublish and                   
                    delete/request                           
                    deletion of their                        
                    profile.                                 

  REQ-PROD-005      The system shall       Must              Confirmed
                    provide public                           
                    professional profile                     
                    pages with                               
                    candidate-approved                       
                    professional                             
                    information and links.                   

  REQ-PROD-006      Public directory and   Must              Confirmed
                    profile responses                        
                    shall never disclose                     
                    private account email                    
                    or telephone fields.                     

  REQ-PROD-007      The system shall       Must              Proposed
                    support search by                        
                    name/keyword and                         
                    structured                               
                    professional filters.                    

  REQ-PROD-008      The system shall       Must              Proposed
                    support filters for                      
                    role,                                    
                    skills/technologies,                     
                    seniority, location,                     
                    language and                             
                    availability where the                   
                    candidate has supplied                   
                    the data.                                

  REQ-PROD-009      The system shall       Must              Confirmed
                    support profile links                    
                    including GitHub,                        
                    GitLab, LinkedIn,                        
                    portfolio and personal                   
                    website.                                 

  REQ-PROD-010      The system shall allow Must              Proposed
                    a candidate to control                   
                    public visibility and                    
                    availability                             
                    indicators.                              

  REQ-PROD-011      The system shall       Must              Proposed
                    provide administrative                   
                    moderation, profile                      
                    reporting and abuse                      
                    handling.                                

  REQ-PROD-012      The system shall       Should            Confirmed
                    provide                                  
                    company/recruiter                        
                    service inquiry forms                    
                    for recruitment,                         
                    hunting and                              
                    outsourcing.                             

  REQ-PROD-013      The system shall       Should            Confirmed
                    provide candidate                        
                    service inquiry paths                    
                    for résumé review,                       
                    interview mentoring                      
                    and technical                            
                    preparation.                             

  REQ-PROD-014      The system shall       Should            Confirmed
                    provide free                             
                    AI-assisted English                      
                    practice, résumé                         
                    review, interview                        
                    simulation and                           
                    technical-test                           
                    preparation resources.                   

  REQ-PROD-015      The system shall       Must              Proposed
                    support localized                        
                    profile URLs, metadata                   
                    and search-engine                        
                    indexing for public                      
                    profiles.                                

  REQ-PROD-016      The system shall       Must              Confirmed
                    provide an Android                       
                    application using the                    
                    same backend and                         
                    domain rules.                            

  REQ-PROD-017      The system shall       Must              Proposed
                    provide privacy                          
                    notice, terms, consent                   
                    capture and                              
                    data-subject request                     
                    workflows.                               

  REQ-PROD-018      The system shall       Should            Proposed
                    support profile                          
                    freshness reminders                      
                    and                                      
                    candidate-controlled                     
                    revalidation.                            

  REQ-PROD-019      The system shall       Should            Proposed
                    provide profile export                   
                    in a portable format.                    

  REQ-PROD-020      The system shall       Could             Pending
                    support recruiter                        
                    accounts, saved                          
                    searches and private                     
                    shortlists.                              

  REQ-PROD-021      The system shall       Could             Pending
                    support job vacancy                      
                    publication and                          
                    applications.                            

  REQ-PROD-022      The system shall       Won't in initial  Deferred
                    provide verified skill release           
                    badges or formal skill                   
                    assessments.                             
  ----------------------------------------------------------------------------

## 1.8 Candidate profile information model

### Public fields --- proposed

-   Public display name.
-   Professional headline.
-   Professional summary / biography.
-   Primary role and additional roles.
-   Seniority / experience band.
-   Skills and technologies, each linked to a normalized taxonomy.
-   Professional experience entries, if candidate chooses to publish
    them.
-   Education and certifications, if candidate chooses to publish them.
-   Portfolio and project links.
-   GitHub, GitLab, LinkedIn and personal website links.
-   City/state/country at a candidate-selected level of precision.
-   Spoken languages and proficiency levels.
-   Work arrangement preferences: remote, hybrid, on-site.
-   Employment preferences: employee, contractor/PJ, freelance,
    project-based; exact taxonomy Pending.
-   Availability status, optional and candidate-controlled.
-   Public profile locale and translated biography fields where
    supplied.
-   Profile updated date or freshness indicator, subject to privacy
    review.

### Private fields --- never public by default

-   Login email.
-   Telephone/mobile number.
-   Authentication credentials and recovery secrets.
-   Legal name if different from public display name.
-   Exact street address.
-   Internal moderation notes.
-   Private résumé attachments.
-   Candidate-service records and mentor notes.
-   Recruitment pipeline notes.
-   Consent and legal-basis records.
-   Security and audit metadata.

### Contact policy

**Confirmed:** public users and ordinary directory search cannot see a
candidate's email or telephone number.

**Pending decision:** whether DevDir will provide a mediated
contact/request form that forwards a message without disclosing the
address, and under what anti-spam, consent and abuse controls. A
mediated contact workflow must not silently become a public email relay.

## 1.9 Search and discovery

Proposed filters:

-   Full-text keyword.
-   Role/job family.
-   Skills/technologies, with AND/OR semantics explicitly defined.
-   Seniority.
-   Country, state and city at selected granularity.
-   Spoken language and proficiency.
-   Availability.
-   Remote/hybrid/on-site preference.
-   Contract preference.
-   Years/experience band, only if defined consistently.
-   Profile updated within a time range.

Search behavior must define normalization, accent-insensitive matching,
synonyms, pagination, stable sorting, empty filters, invalid filters,
and relevance ordering. Search must not expose private data through
facets, counts, autocomplete or error messages.

**Proposed initial implementation:** SQLite FTS5 for public-profile text
search plus indexed relational filters. Validate query quality and scale
before considering an external search engine.

## 1.10 Internationalization and localization

Required locales:

  Locale    Language
  --------- ---------------------
  `en`      English
  `pt-BR`   Portuguese (Brazil)
  `de`      German
  `es`      Spanish
  `fr`      French
  `it`      Italian

Requirements:

-   Locale-prefixed routes, e.g. `/en/...`, `/pt-br/...`, `/de/...`,
    `/es/...`, `/fr/...`, `/it/...`.
-   Locale switcher on public and authenticated screens.
-   Browser-language suggestion without forcing an irreversible
    redirect.
-   Preserve the user's explicit locale choice.
-   Localized navigation, forms, validation, system messages, metadata,
    legal content and transactional emails.
-   Correct date, number and relative-time formatting.
-   Profile content may be authored in one language; do not fabricate
    translations. Display original-language indicator and optionally
    machine-generated translations only after explicit policy approval.
-   `hreflang`, canonical URL and localized sitemap support.
-   Translation completeness checks in CI.
-   Translation keys stable and independent of display text.
-   English should be the primary international discovery language;
    `pt-BR` is the primary local language. Final default locale is
    Pending.

## 1.11 AI career resources

AI features are free to candidates in the product's stated offering, but
provider usage may create operating costs. Product and PROJECT must set
quotas, abuse controls, provider selection and retention policy before
launch.

Resource concepts:

-   English conversation and workplace communication practice.
-   English résumé and LinkedIn profile review.
-   International résumé/CV structure and wording review.
-   Interview simulation by role and seniority.
-   Behavioral interview practice.
-   Technical interview question practice.
-   Coding-test preparation and explanation.
-   Portfolio/project description improvement.

Requirements:

-   Clearly identify AI-generated content.
-   Do not claim that AI output guarantees hiring success or objectively
    certifies competence.
-   Candidate must review all generated résumé statements; system must
    not invent experience, qualifications or achievements.
-   Do not submit a résumé or profile to an external AI provider without
    clear disclosure and an appropriate user action.
-   Minimize personal data sent to providers; redact contact data unless
    necessary and explicitly authorized.
-   Define prompt-injection defenses for uploaded documents and
    retrieved content.
-   Define per-user quotas, rate limits, maximum input size, output size
    and cost ceilings.
-   Provide provider outage, refusal, timeout and quota-exhaustion
    states.
-   Do not use candidate content for model training unless separately
    and explicitly authorized by the user and permitted by the provider
    contract.
-   AI features remain optional and must not block profile creation or
    directory access.

## 1.12 Commercial services

### Company-facing

-   Recruitment and candidate sourcing.
-   Executive/technical talent hunting.
-   International candidate sourcing.
-   Outsourcing/bodyshopping of Brazilian technology professionals.
-   Candidate shortlist preparation.
-   CV/profile review as part of recruitment delivery.

### Candidate-facing

-   Résumé/CV review.
-   International résumé adaptation.
-   Interview mentoring.
-   English interview practice.
-   Technical interview and test preparation.

Service pages must distinguish directory functionality (free) from
human-delivered services (commercial terms to be agreed). Pricing,
guarantees, refund policy, contract form, placement fee, outsourcing
employment/contracting model and geographic coverage are Pending.

## 1.13 UX, accessibility and content

-   Responsive-first layout; directory search and profile editing must
    be usable on narrow mobile screens.
-   Consistent design system across web and Android, without forcing
    identical layouts.
-   WCAG 2.2 AA is Proposed as the web accessibility target; owner
    approval and test scope Pending.
-   Visible keyboard focus, semantic headings, form labels, accessible
    errors, sufficient contrast and reduced-motion support.
-   No critical information conveyed by color alone.
-   Professional profile pages prioritize identity, role, skills,
    experience, location and links.
-   Search results must support both scanning and accessible reading
    order.
-   Avoid dark patterns in consent, publication and account deletion.
-   Provide empty, loading, error, stale, offline and permission-denied
    states.

## 1.14 Product success measures

Do not set arbitrary targets before baseline measurement. Establish
baseline and review windows after launch.

  -----------------------------------------------------------------------
  Metric ID               Measure                 Definition / use
  ----------------------- ----------------------- -----------------------
  MET-001                 Published profiles      Count of active,
                                                  public, non-deleted
                                                  profiles

  MET-002                 Profile completeness    Completion score based
                                                  on explicitly defined
                                                  fields

  MET-003                 Profile freshness       Share of public
                                                  profiles updated within
                                                  defined period

  MET-004                 Search-to-profile       Profile opens divided
                          engagement              by relevant search
                                                  sessions

  MET-005                 Professional link       Outbound clicks per
                          engagement              profile and link type

  MET-006                 Candidate activation    Registrations that
                                                  publish a profile

  MET-007                 Candidate retention     Candidates maintaining
                                                  a current profile over
                                                  time

  MET-008                 Company leads           Qualified company
                                                  service inquiries

  MET-009                 Recruitment outcomes    Engagements,
                                                  shortlists, interviews
                                                  and placements, tracked
                                                  only with appropriate
                                                  consent and contract

  MET-010                 AI resource usefulness  Completion, repeat use
                                                  and candidate feedback;
                                                  not raw token volume

  MET-011                 Privacy incidents       Confirmed unauthorized
                                                  disclosure or access

  MET-012                 Localization quality    Missing translations,
                                                  fallback frequency and
                                                  reported translation
                                                  defects
  -----------------------------------------------------------------------

Guardrails: privacy incidents, spam/abuse, false or misleading profile
claims, AI cost per active candidate, poor search relevance, profile
staleness and accessibility defects.

------------------------------------------------------------------------

# 2. PROJECT

## 2.1 Delivery and architecture decision summary

  -----------------------------------------------------------------------
  Decision ID             Decision                Status
  ----------------------- ----------------------- -----------------------
  DEC-001                 Website frontend uses   Confirmed
                          TypeScript and Next.js. 

  DEC-002                 UI component foundation Confirmed
                          uses shadcn/ui.         

  DEC-003                 Styling uses Tailwind   Confirmed
                          CSS.                    

  DEC-004                 Website uses SSR and    Confirmed
                          SSG where appropriate.  

  DEC-005                 Backend uses Rust and   Confirmed
                          SQLite.                 

  DEC-006                 Backend is a modular    Confirmed
                          monolith exposing REST  
                          API.                    

  DEC-007                 Web frontend and        Confirmed
                          backend are deployed    
                          using Docker.           

  DEC-008                 Android app is native   Confirmed
                          Kotlin with Jetpack     
                          Compose.                

  DEC-009                 Android is a            Confirmed
                          mobile-oriented         
                          companion to the web    
                          product and uses the    
                          same backend.           

  DEC-010                 Initial application     Confirmed
                          supports six locales.   

  DEC-011                 Initial production      Proposed operational
                          database is SQLite on   interpretation
                          persistent local        
                          storage.                

  DEC-012                 Use Axum, Tokio, SQLx   Proposed
                          and SQLite FTS5.        

  DEC-013                 Use Next.js App Router, Proposed
                          Server Components and   
                          `next-intl`.            

  DEC-014                 Use OpenAPI as the API  Proposed
                          contract and            
                          generate/validate       
                          client models.          

  DEC-015                 Android uses Navigation Proposed
                          3, ViewModel,           
                          Coroutines/Flow, Hilt   
                          and Retrofit or Ktor    
                          Client.                 
  -----------------------------------------------------------------------

## 2.2 High-level system context

``` text
Public visitors / Candidates / Recruiters / Administrators
                         |
                  HTTPS / CDN / WAF
                         |
               Next.js Web Application
          SSR / SSG / localized public routes
                         |
                  REST API / HTTPS
                         |
              Rust Modular Monolith
        Auth | Profiles | Search | Admin | Services
        AI Resources | Localization | Audit | Email
                         |
                   SQLx / SQLite
             Persistent local volume + backups
                         |
            External providers (optional)
      Email | AI model API | object storage | analytics

Android App (Kotlin + Compose)
             |
       Same REST API
             |
       Same business rules
```

The web frontend and Rust backend are separately packaged/deployed
Docker services, but the backend remains one deployable modular
monolith. SQLite is not shared over a network filesystem and is not
accessed directly by the Next.js frontend or Android application.

## 2.3 Repository and workspace layout

**Proposed monorepo:**

``` text
devdir/
├── AGENTS.md
├── README.md
├── pentapro/
│   ├── changes/
│   ├── product/
│   ├── project/
│   ├── production/
│   ├── proof/
│   └── process/
├── apps/
│   ├── web/                 # Next.js + TypeScript
│   └── android/             # Kotlin + Jetpack Compose
├── services/
│   └── api/                 # Rust modular monolith
├── contracts/
│   ├── openapi/
│   └── schemas/
├── docs/
│   ├── architecture/
│   ├── security/
│   ├── operations/
│   └── decisions/
├── deploy/
│   ├── docker/
│   └── compose/
├── scripts/
└── .github/workflows/
```

This layout is a proposal, not a requirement to create separate
deployable services beyond web and API. Shared contract files are
authoritative; do not duplicate API schemas manually across clients.

## 2.4 Web frontend stack

  -----------------------------------------------------------------------
  Concern                 Recommended choice      Reason / constraint
  ----------------------- ----------------------- -----------------------
  Framework               Next.js App Router +    SSR, SSG, routing,
                          React + TypeScript      metadata, server/client
                                                  component model

  UI components           shadcn/ui               Source-owned
                                                  components, composable
                                                  primitives and
                                                  accessibility
                                                  foundations

  Styling                 Tailwind CSS            Utility-based styling
                                                  with controlled design
                                                  tokens

  Accessible primitives   Radix UI where used by  Keyboard and
                          shadcn/ui               interaction primitives

  Icons                   Lucide React            Consistent icon system

  Forms                   React Hook Form + Zod   Typed form state and
                                                  validation

  Server state            TanStack Query for      Cache, mutations and
                          client-side interactive invalidation; avoid
                          data where needed       duplicating
                                                  server-rendered data
                                                  unnecessarily

  Tables                  TanStack Table when     Headless data table
                          advanced tables are     behavior
                          required                

  Internationalization    `next-intl`             Locale routing,
                                                  messages, server
                                                  components and
                                                  formatting

  API types               OpenAPI-generated       Contract consistency
                          TypeScript client or    
                          schema-derived types    

  Testing                 Vitest, Testing         Unit/component and
                          Library, Playwright     browser journeys

  Lint/format             ESLint, Prettier,       Consistent code and
                          TypeScript strict mode  early defect detection

  Package manager         pnpm                    Reproducible workspace
                                                  and lockfile

  Build                   Next.js production      Repeatable production
                          build in Docker         artifact
  -----------------------------------------------------------------------

Use React Server Components by default. Use Client Components only for
browser interaction, local state or browser APIs. Avoid turning entire
route trees into client components. Public profile pages and directory
landing pages should be server-rendered or statically generated where
safe.

### Rendering strategy

-   **SSG / static generation:** home, about, service descriptions,
    resource landing pages, taxonomy/role landing pages and selected
    public content that changes infrequently.
-   **ISR / revalidation:** public profile pages and public directory
    pages when a bounded stale window is acceptable. Invalidate affected
    cache tags after publication, edit, unpublish or moderation.
-   **SSR / dynamic:** authenticated dashboards, private profile
    editing, recruiter workflows, admin pages, personalized resources
    and search states requiring fresh/private data.
-   **Client rendering:** local interactions, filter controls, forms and
    progressive enhancement only.

Do not statically cache private profile data or authenticated responses.
Cache keys must include locale and relevant public resource identity.
Unpublish, deletion, moderation and privacy changes require prompt cache
invalidation and explicit search-engine behavior.

### Web UI conventions

-   Use design tokens and CSS variables for brand, semantic colors,
    typography, spacing, radii and shadows.
-   Use shadcn/ui components as source code and maintain local component
    ownership.
-   Avoid one-off CSS frameworks or a second competing component
    library.
-   Establish responsive breakpoints and profile-card variants.
-   Use semantic HTML and accessible forms.
-   Avoid unnecessary global state; keep state close to the owning
    feature.
-   Separate public, candidate, recruiter and admin route groups.

## 2.5 Rust backend stack

  --------------------------------------------------------------------------
  Concern                 Recommended choice         Reason / constraint
  ----------------------- -------------------------- -----------------------
  Language                Stable Rust toolchain,     Reproducible builds
                          pinned by                  
                          `rust-toolchain.toml`      

  Async runtime           Tokio                      Mature asynchronous
                                                     runtime

  HTTP framework          Axum                       Typed routing,
                                                     middleware integration
                                                     and Tokio ecosystem

  Database                SQLite                     Low operational
                                                     overhead and
                                                     single-node deployment

  Database access         SQLx with compile-time     Async SQL and migration
                          checked queries where      support
                          practical                  

  Serialization           Serde                      JSON and typed
                                                     serialization

  Validation              `validator` or explicit    Input validation at
                          domain validation          boundaries

  API documentation       OpenAPI via `utoipa` or    Contract-first API
                          generated contract         

  Authentication          `argon2` for password      Password and session
  primitives              hashing; cryptographically security
                          secure token/session       
                          generation                 

  Sessions                Opaque server-side         Revocation and
                          sessions stored in SQLite; centralized control
                          secure HttpOnly cookies    
                          for web                    

  Observability           `tracing`,                 Correlation and
                          `tracing-subscriber`,      diagnostics
                          structured JSON logs       

  Errors                  `thiserror` internally;    Predictable error
                          stable public error        handling
                          envelope                   

  Configuration           Environment variables +    Container configuration
                          validated typed config     

  Email                   Provider adapter behind an Avoid provider lock-in
                          internal interface         

  AI                      Provider adapter with      Cost and privacy
                          quotas and redaction       control

  Testing                 `cargo test`, integration  Domain and API
                          tests, testcontainers only verification
                          if justified               

  Quality                 `cargo fmt`,               Consistency and
                          `clippy -- -D warnings`,   supply-chain hygiene
                          dependency audit           
  --------------------------------------------------------------------------

**Alternative Pending:** `actix-web` is a viable framework. Axum is the
proposed default because of its integration with Tokio and typed
extractor/middleware model. The team should avoid framework switching
after implementation begins without a documented ADR.

### Modular monolith boundaries

Suggested Rust modules:

-   `identity`: accounts, credentials, sessions, email verification and
    recovery.
-   `profiles`: public/private profile data, publication state and
    profile lifecycle.
-   `taxonomy`: roles, seniority, technologies, skills and languages.
-   `directory`: public search, filtering, sorting and profile
    discovery.
-   `recruiting`: company inquiries, candidate sourcing and engagement
    records.
-   `career_resources`: AI learning and preparation resources.
-   `content`: static pages, guides and localized content metadata.
-   `localization`: locale and translation management where dynamic
    content is needed.
-   `moderation`: reports, review queues, suspension and publication
    decisions.
-   `notifications`: email and in-app notification orchestration.
-   `audit`: security-sensitive and administrative audit events.
-   `admin`: platform settings, users, taxonomies and operational
    controls.

Modules communicate through application/domain interfaces; do not allow
arbitrary cross-module SQL access. Keep HTTP handlers thin and place
business rules in application/domain services.

## 2.6 SQLite architecture and constraints

SQLite is selected to reduce hosting and operations overhead. It is
suitable for a single-node modular monolith when write concurrency, data
volume and operational topology remain within its limits.

**Proposed configuration:**

-   Database file on a persistent local block volume, never an ephemeral
    container layer.
-   WAL journal mode, with SQLite version at or above the version
    containing the relevant WAL-reset fix.
-   Foreign keys enabled on every connection.
-   Busy timeout and bounded retry for transient lock contention.
-   Explicit transaction boundaries.
-   Prepared/parameterized statements only.
-   Connection pool sized conservatively; do not assume unlimited
    concurrent writers.
-   Regular integrity checks and tested backup/restore.
-   Keep database, WAL and shared-memory files on the same local
    filesystem.
-   Never place a live WAL database on NFS or a generic network
    filesystem.
-   Backups must use SQLite's online backup mechanism or a coordinated
    safe snapshot; copying only the main `.db` file while writes are
    active is not an acceptable backup strategy.
-   Monitor write contention, transaction duration, database size, WAL
    growth and backup age.

SQLite serializes writes: there can be only one writer at a time. WAL
allows readers and a writer to proceed concurrently but does not create
multiple simultaneous writers. If measured traffic or availability
requirements exceed this model, migration to PostgreSQL should be
evaluated through an ADR before adding complexity.

## 2.7 Data model --- initial logical entities

  -----------------------------------------------------------------------
  Entity                  Purpose                 Key fields
                                                  (illustrative)
  ----------------------- ----------------------- -----------------------
  UserAccount             Authentication identity id, email_private,
                                                  password_hash, status,
                                                  created_at

  CandidateProfile        Professional            user_id, slug,
                          public/private profile  display_name, headline,
                                                  summary,
                                                  location_precision,
                                                  visibility,
                                                  availability

  ProfileTranslation      Localized profile       profile_id, locale,
                          content                 headline, summary,
                                                  biography

  Skill                   Normalized              id, canonical_name,
                          technology/skill        category, status
                          taxonomy                

  ProfileSkill            Candidate-supplied      profile_id, skill_id,
                          skill association       proficiency_optional,
                                                  years_optional

  Role                    Job family /            id, canonical_name,
                          professional role       category
                          taxonomy                

  ProfileRole             Role associations       profile_id, role_id,
                                                  primary_flag

  ProfessionalLink        Candidate-controlled    profile_id, type, url,
                          external links          label, visibility

  Experience              Optional work history   profile_id,
                                                  organization, title,
                                                  dates, description,
                                                  visibility

  Education               Optional education      profile_id,
                          history                 institution,
                                                  qualification, dates

  Certification           Optional credential     profile_id, issuer,
                          record                  name, issue_date,
                                                  expiry_date

  SpokenLanguage          Language and            id, locale/name
                          proficiency taxonomy    

  ProfileLanguage         Candidate language      profile_id,
                          ability                 language_id,
                                                  proficiency

  WorkPreference          Work and contract       profile_id,
                          preferences             arrangement,
                                                  engagement_type, region

  RecruiterOrganization   Company/recruiter       id, name, website,
                          identity                verification_status

  ServiceInquiry          Company or candidate    id, requester,
                          service request         service_type, status,
                                                  description

  CandidateConsent        Consent/authorization   id, subject_id,
                          evidence                purpose, version,
                                                  timestamp, withdrawal

  AIUsageRecord           AI request metadata and id, user_id, provider,
                          cost controls           model, purpose,
                                                  token/cost metadata,
                                                  status

  ModerationCase          Report and moderation   id, target, reason,
                          lifecycle               status, reviewer

  AuditEvent              Security/admin event    id, actor, action,
                          trail                   target, timestamp,
                                                  correlation_id

  EmailVerification       Verification token      user_id, token_hash,
                          state                   expires_at, consumed_at

  Session                 Server-side session     id, user_id,
                                                  token_hash, expires_at,
                                                  revoked_at

  PasswordReset           Single-use reset token  user_id, token_hash,
                          state                   expires_at, consumed_at
  -----------------------------------------------------------------------

Use opaque UUID/ULID identifiers rather than exposing sequential
database IDs. Define uniqueness, foreign keys, cascade behavior,
indexes, data classification and retention per entity before migrations
are finalized.

### Data invariants

-   Private account contact fields are not columns selected by public
    profile query paths.
-   Public API DTOs are separate types from database models and private
    account models.
-   A profile cannot be public unless required publication and consent
    conditions are satisfied.
-   Unpublishing or suspending a profile removes it from public search
    and profile routes.
-   A professional link must pass scheme and URL validation; unsafe
    schemes are rejected.
-   Profile owner can only mutate their own profile unless an authorized
    admin action is recorded.
-   Recruiter service workflows do not grant unrestricted access to
    candidate private data.
-   Consent withdrawal must stop future processing for the affected
    purpose and trigger applicable downstream handling.
-   Deletion and retention behavior must include backups, logs, AI
    provider records and derived data where applicable.

## 2.8 REST API contract

Base path: `/api/v1`.

All endpoints use HTTPS in production. JSON is UTF-8. OpenAPI is the
canonical API contract. API errors use a stable envelope with
machine-readable code, human-readable localized message key, correlation
ID and field errors where relevant.

### Proposed public endpoints

-   `GET /api/v1/public/profiles`
-   `GET /api/v1/public/profiles/{slug}`
-   `GET /api/v1/public/taxonomies/skills`
-   `GET /api/v1/public/taxonomies/roles`
-   `GET /api/v1/public/taxonomies/languages`
-   `POST /api/v1/public/service-inquiries`

### Proposed account/profile endpoints

-   `POST /api/v1/auth/register`
-   `POST /api/v1/auth/login`
-   `POST /api/v1/auth/logout`
-   `POST /api/v1/auth/refresh` only if token-based refresh is selected
-   `POST /api/v1/auth/verify-email`
-   `POST /api/v1/auth/password-reset/request`
-   `POST /api/v1/auth/password-reset/confirm`
-   `GET /api/v1/me`
-   `GET /api/v1/me/profile`
-   `PUT /api/v1/me/profile`
-   `PATCH /api/v1/me/profile/visibility`
-   `GET /api/v1/me/privacy`
-   `POST /api/v1/me/data-export`
-   `POST /api/v1/me/deletion-request`

### Proposed recruiter/admin endpoints

-   `POST /api/v1/recruiter/inquiries`
-   `GET /api/v1/admin/profiles`
-   `PATCH /api/v1/admin/profiles/{id}/moderation`
-   `GET /api/v1/admin/reports`
-   `POST /api/v1/admin/taxonomies`
-   `PATCH /api/v1/admin/taxonomies/{id}`

### Proposed AI endpoints

-   `GET /api/v1/resources`
-   `POST /api/v1/ai/career-review`
-   `POST /api/v1/ai/english-practice`
-   `POST /api/v1/ai/interview-simulation`
-   `POST /api/v1/ai/technical-practice`

AI endpoints must enforce authentication, quotas, request size, rate
limits, purpose-specific retention and provider policies. Exact paths
and schemas are Proposed until API contract design.

### API contract requirements

-   Pagination uses a consistent cursor or page model; choose one and
    document it.
-   Sorting is allowlisted, not arbitrary SQL input.
-   Filters are validated against supported taxonomy and query limits.
-   Public DTOs never contain email, phone, private notes, consent
    records or internal IDs that create avoidable exposure.
-   Authentication and authorization are enforced server-side on every
    private operation.
-   Mutating requests support idempotency where retry ambiguity could
    create duplicate external effects.
-   Use rate limits for login, registration, recovery, public search,
    inquiry forms and AI operations.
-   Use versioned error codes and stable response semantics.
-   Include request/correlation IDs in logs and error responses.
-   Generate API docs and test contract compatibility in CI.

## 2.9 Authentication, authorization and security design

**Proposed initial model:** email + password with email verification,
opaque server-side sessions, secure HttpOnly/SameSite cookies for web,
and a secure mobile authentication mechanism for Android. Final
web/mobile token/session strategy is Pending.

-   Password hashing with Argon2id and per-password salts.
-   Never store raw passwords, reset tokens or session tokens.
-   Secure, HttpOnly, SameSite cookies; CSRF protection for
    cookie-authenticated state-changing requests.
-   Rate-limit authentication and recovery flows.
-   Email verification and single-use, expiring password reset.
-   Session revocation on logout, password reset and account suspension.
-   RBAC for candidate, recruiter, editor, moderator and administrator.
-   Resource-level authorization: candidate can mutate own profile only.
-   Admin actions require least privilege and audit logging.
-   Protect against IDOR, mass assignment, SQL injection, XSS, CSRF,
    SSRF, open redirects, clickjacking and malicious file uploads.
-   Restrict profile link schemes to `https` (and optionally `http` only
    with a deliberate policy); never render arbitrary HTML from profile
    fields.
-   Security headers, CSP, HSTS, secure cookies and appropriate CORS
    policy.
-   Secrets only through deployment secret management/environment
    injection, never source control or image layers.
-   Dependency scanning, SBOM and container image scanning.
-   Threat model at least for account takeover, private contact
    disclosure, profile impersonation, spam, scraping, malicious links,
    prompt injection, AI data leakage and admin compromise.

## 2.10 File and media handling

**Pending:** whether profile photos and résumé uploads are in the first
release.

If enabled: - Store files outside SQLite in a dedicated object/file
storage abstraction. - Store metadata and ownership in SQLite. - Enforce
MIME/type/size limits and inspect actual file content. - Generate safe
image derivatives; strip EXIF metadata. - Use private storage for
résumés and public storage only for explicitly public profile images. -
Malware scanning and quarantine for uploaded documents. - Signed,
short-lived access for private files. - Define retention, deletion,
backup and access audit. - Never pass uploaded documents to an AI
provider without user action, disclosure and redaction policy.

## 2.11 Android application architecture

Native Android app in Kotlin with Jetpack Compose. It consumes the same
REST API and must not implement separate business rules.

  -----------------------------------------------------------------------
  Concern                             Recommended choice
  ----------------------------------- -----------------------------------
  UI                                  Jetpack Compose + Material 3

  Architecture                        Layered UI/data architecture,
                                      unidirectional data flow

  State                               ViewModel + StateFlow;
                                      `collectAsStateWithLifecycle`

  Async                               Kotlin Coroutines and Flow

  Navigation                          Navigation 3 (validate maturity and
                                      app compatibility before pinning)

  Dependency injection                Hilt for multi-screen app

  HTTP                                Retrofit + OkHttp or Ktor Client;
                                      select one, do not maintain both

  Serialization                       Kotlinx Serialization

  Local persistence                   DataStore for preferences; Room
                                      only for meaningful offline/cache
                                      requirements

  Background work                     WorkManager for deferrable
                                      sync/notifications

  Image loading                       Coil

  Testing                             JUnit, kotlinx-coroutines-test,
                                      Compose UI tests, Macrobenchmark

  Build                               Gradle Kotlin DSL, version catalog,
                                      pinned AGP/Kotlin/Compose BOM

  Quality                             Detekt or KtLint (choose one
                                      primary formatter/linter), Android
                                      Lint
  -----------------------------------------------------------------------

Architecture: - `ui`: screens, reusable composables, navigation and
theme. - `feature/*`: profile, directory, account, resources,
settings. - `domain`: use cases and domain models where complexity/reuse
warrants. - `data`: repositories, API DTOs, mapping and local data
sources. - `core/network`, `core/designsystem`, `core/common`,
`core/testing`.

Use single-activity architecture, screen-level ViewModels, immutable UI
state, repositories and lifecycle-aware collection. Avoid passing
Activity/Context into ViewModels. Do not use WebView as a substitute for
the native application. Public profile and directory content can open
canonical web URLs through Android App Links.

### Android feature parity

Initial Android scope should prioritize: - Sign in, sign out, account
recovery. - View/edit candidate profile. - Profile visibility and
availability. - Browse and search professionals. - View public profile
and open professional links. - View free resources and use approved AI
resources. - Account/privacy settings and data requests.

Admin dashboards and complex recruiter operations may remain web-only
initially. This is a deliberate responsive-platform scope decision, not
an inconsistency.

## 2.12 Shared design and content architecture

-   Brand symbol: ➗ is the DevDir emoji/brand marker; visual asset
    usage remains governed by brand files.
-   Shared semantic color and typography tokens documented for web and
    Android.
-   Shared terminology glossary for role, seniority, skill,
    availability, employment type and language proficiency.
-   API taxonomy identifiers are stable and independent of localized
    labels.
-   Web and Android localize labels from the same conceptual taxonomy,
    but may ship separate translation bundles.
-   Do not assume every professional-authored field is translated into
    all six languages.

## 2.13 External dependencies and providers

  -----------------------------------------------------------------------
  Dependency              Purpose                 Status / control
  ----------------------- ----------------------- -----------------------
  Email delivery provider Verification, recovery  Pending selection;
                          and notifications       provider adapter
                                                  required

  AI model provider       Career and language     Pending selection;
                          resources               privacy/cost review
                                                  required

  Object storage          Optional profile images Pending; not required
                          and private documents   if no uploads

  DNS/CDN/WAF             Public delivery and     Pending provider
                          protection              

  Analytics               Product measurement     Proposed
                                                  privacy-minimizing,
                                                  consent-aware analytics

  Error monitoring        Application diagnostics Proposed; redact
                                                  personal data

  CAPTCHA/anti-bot        Abuse prevention        Conditional; choose
                                                  only if observed abuse
                                                  warrants it
  -----------------------------------------------------------------------

Every critical provider needs documented limits, data processing terms,
pricing, outage behavior, export and exit strategy.

## 2.14 Technical quality requirements

  -----------------------------------------------------------------------
  ID                Quality           Target / method   Status
                    requirement                         
  ----------------- ----------------- ----------------- -----------------
  NFR-001           Public pages must Browser/device    Proposed
                    be responsive and matrix in PROOF   
                    usable on                           
                    supported                           
                    mobile/desktop                      
                    browsers.                           

  NFR-002           Public pages must Crawl/render      Confirmed intent
                    support SSR/SSG   tests             
                    and search-engine                   
                    metadata.                           

  NFR-003           Public profile    Contract and      Confirmed
                    and search        security tests    
                    responses must                      
                    exclude private                     
                    contact data.                       

  NFR-004           All six locales   Translation       Confirmed
                    must be supported completeness CI   
                    from first                          
                    release.                            

  NFR-005           Web API and       Contract and      Confirmed
                    Android must use  cross-client      
                    the same business tests             
                    rules.                              

  NFR-006           Production        Reproducible      Confirmed
                    services must be  Docker build and  
                    containerized.    deployment        

  NFR-007           SQLite data must  Persistent volume Proposed
                    survive container and restore test  
                    replacement.                        

  NFR-008           Backup and        Restore rehearsal Proposed
                    recovery must be  and integrity     
                    tested.           checks            

  NFR-009           Accessibility     Automated +       Proposed
                    target should be  manual audit      
                    WCAG 2.2 AA.                        

  NFR-010           No critical       Log scanning and  Proposed
                    secrets or        review            
                    private personal                    
                    data in logs.                       

  NFR-011           API must be       Load/abuse tests  Proposed
                    rate-limited on                     
                    abuse-prone                         
                    endpoints.                          

  NFR-012           Performance       Real-user and     Pending
                    objectives must   synthetic         
                    be baselined      measurement       
                    before numeric                      
                    SLO approval.                       
  -----------------------------------------------------------------------

------------------------------------------------------------------------


## 2.15 Architecture refinements and implementation boundaries

The following refinements extend the existing modular-monolith direction. They are **Proposed** unless explicitly marked Confirmed elsewhere. They do not authorize implementation or supersede unresolved product-owner decisions.

### 2.15.1 Deployment and application boundary

- Keep the web application and Rust API as independently buildable and deployable artifacts, even if the initial production release runs them on the same host or behind the same reverse proxy.
- The browser must not connect directly to SQLite. All durable business operations go through the Rust API.
- Next.js may perform server-side rendering and server-side data fetching, but it must use the same documented API contracts and authorization rules as Android and other clients. Do not create a second, hidden business-logic implementation in Next.js.
- Next.js Server Components may call the API from the server runtime. Browser-side interactions use the public API surface or narrowly scoped Next.js server actions only when they remain presentation orchestration and do not duplicate domain rules.
- Keep authentication/session handling explicit. If a web BFF/session layer is introduced, document it as a security boundary and ensure it delegates authorization and domain operations to the API.
- A reverse proxy may route `/` to the web application and `/api/` to the Rust service. The public URL layout is a deployment decision and must not leak internal service names.

### 2.15.2 Rust module structure

Use domain-oriented modules with explicit inward dependencies. The proposed baseline is:

```text
services/api/src/
  main.rs
  bootstrap/
  config/
  http/
    routes/
    middleware/
    extractors/
    error/
  modules/
    identity/
      domain/
      application/
      infrastructure/
      http/
    profiles/
    directory/
    taxonomy/
    moderation/
    recruiting/
    notifications/
    ai_resources/
    audit/
  shared/
    ids/
    clock/
    pagination/
    validation/
    telemetry/
```

Rules:

1. `domain` contains business concepts, invariants and domain policies; it must not depend on Axum, SQLx, HTTP, filesystem or provider SDKs.
2. `application` coordinates use cases, authorization checks, transactions and ports; it depends on domain abstractions rather than concrete external providers.
3. `infrastructure` implements persistence, external provider adapters, queues and filesystem/object storage adapters.
4. `http` maps transport requests/responses to application use cases. It must not contain business policy or SQL queries.
5. Cross-module calls use public application interfaces or explicitly shared types. Avoid direct access to another module's tables/repositories.
6. Do not force empty subdirectories or excessive abstraction into small modules. Apply the layers when they provide a meaningful boundary.
7. Database migrations are centrally ordered, reviewed and owned by the backend; module ownership of tables is documented.

### 2.15.3 OpenAPI as the API source of truth

**DEC-016 — Proposed: OpenAPI-first contract governance.**

- Maintain the canonical OpenAPI document under `contracts/openapi/`.
- Every externally consumed REST endpoint must be represented, including authentication requirements, roles/scopes, request/response schemas, validation constraints, pagination, sorting, filtering, error responses and deprecation status.
- Define a consistent error envelope with a stable machine-readable code, safe human-readable message, request/correlation ID and optional field-level validation details. Never expose stack traces, SQL details, secrets or private contact data.
- Use explicit API versioning policy. Prefer additive compatible changes within a version; breaking changes require a documented migration/deprecation plan and owner approval.
- CI validates the OpenAPI document, detects breaking changes against the accepted baseline and verifies that implementation behavior matches the contract.
- Generate or validate TypeScript and Kotlin client models from the canonical contract. Generated files must be reproducible and must not be hand-edited.
- The OpenAPI contract is not a substitute for authorization tests or product acceptance.

**DEC-017 — Proposed: generated client contracts.**

- Generate a typed TypeScript client for the Next.js application and a Kotlin client/model layer for Android from the same OpenAPI source.
- Pin generator versions and configuration; record them in the repository and regenerate deterministically in CI.
- Keep transport DTOs separate from frontend view models and Rust domain entities. Do not expose database rows as public API schemas.
- Add contract tests for representative success, validation, unauthorized, forbidden, not-found, conflict, rate-limit and server-error responses.

### 2.15.4 Domain taxonomy and canonical identifiers

**DEC-019 — Proposed: centralized taxonomy service/module.**

- Roles, skills, seniority, employment type, work arrangement, availability, languages, locations and other filterable classifications must use canonical stable identifiers rather than translated strings as stored keys.
- Each taxonomy item should support: stable ID, taxonomy type, canonical key, status, parent/relationship references where relevant, locale-specific labels and descriptions, synonyms/search aliases, sort order, provenance, created/updated timestamps and deprecation/supersession links.
- User-facing translations must not change the underlying identifier. API filters and stored profile values use canonical IDs.
- Taxonomy changes require authorization, audit history, validation of references and a defined effect on existing profiles and saved searches.
- Do not hard-delete a taxonomy item already referenced by profiles. Deprecate or supersede it and define migration behavior.
- Distinguish controlled vocabulary from free-form profile skills. If free-form skills are accepted, normalize/search-map them without silently rewriting the candidate's declared text.

### 2.15.5 Cache, rendering and invalidation

**DEC-020 — Proposed: explicit privacy-aware cache policy.**

Define cache behavior per data classification and route. The default for authenticated or candidate-specific data is `private, no-store` unless a reviewed design proves a safer alternative.

- Public, published profile pages may be cached only from a projection containing explicitly public fields. Private contact fields must never enter the public cache payload, rendered HTML, metadata, page props, logs or serialized client state.
- Authenticated profile editing, recruiter workspaces, moderation, account and admin responses are private and must not be shared across users or roles.
- Public directory/search responses may be cached only with bounded TTL and explicit invalidation/revalidation behavior. Avoid caching queries whose results reveal private or restricted data.
- Define cache keys using locale, normalized filters, pagination/sort and relevant public data version. Never include secrets or raw personal contact details in keys.
- Profile publication, unpublication, visibility change, public-field edit, taxonomy change and moderation action must trigger appropriate invalidation.
- Unpublishing or privacy-tightening actions require priority invalidation and a defined maximum exposure window. If invalidation fails, the system must fail safely and alert operators.
- Use Next.js cache tags/revalidation only as an implementation mechanism behind an application-level policy. Document which mutation emits which invalidation event.
- Test that private data cannot be obtained through cache reuse, CDN behavior, stale pages, metadata endpoints or alternate locales.

### 2.15.6 SQLite-backed asynchronous work

**DEC-021 — Proposed: persistent jobs and transactional outbox on SQLite.**

- Do not introduce Redis, RabbitMQ or Kafka for the first increment without measured requirements that SQLite-backed processing cannot satisfy.
- Store job state durably in SQLite. A job record should include stable ID, type/version, payload reference, status, attempt count, available-at time, lease/lock information, creation/update timestamps, last error classification and correlation ID.
- Use bounded polling/claiming with short write transactions. Never hold a SQLite write transaction while performing network I/O or long-running AI/provider work.
- Make handlers idempotent. Use stable idempotency keys and unique constraints for externally visible effects such as email, contact requests and AI billing operations.
- Use bounded exponential backoff with jitter, maximum attempts, dead-letter/terminal failure state and operator-visible retry controls.
- Use a transactional outbox when a committed domain change must reliably schedule asynchronous work: write the domain mutation and outbox record in the same SQLite transaction; a worker dispatches and marks the event processed.
- Define job payload versioning and compatibility across deployments. Avoid storing unnecessary personal data in job payloads; use references and re-check authorization/visibility at execution time.
- Record metrics for queue depth, oldest pending age, processing latency, retries, terminal failures and worker heartbeat.
- Run one active worker process initially unless concurrency and SQLite locking behavior are proven safe. Multiple processes must use an explicit lease/claim strategy and be tested under contention.
- Establish thresholds that trigger reconsideration of a separate queue/database, based on measured write contention, backlog age, throughput and recovery requirements.

### 2.15.7 Search architecture

- SQLite FTS5 is a proposed initial full-text search implementation, subject to a technical spike and approval.
- Define separate indexed public search projections; never index private contact fields or unpublished profile content into a public search surface.
- Structured filters should use normalized columns/relations and appropriate indexes; avoid relying on translated display strings for filtering.
- Define deterministic ranking and stable pagination. Prefer cursor/keyset pagination for large or frequently changing result sets; document when offset pagination is acceptable.
- Search results must re-check publication/visibility and moderation state at query time or through a safely invalidated projection.
- Include locale-aware tokenization/normalization considerations for Portuguese and the other launch locales. Validate accent handling, synonyms and mixed-language skill terms.
- Create representative datasets and benchmark query plans, latency and index size before committing to more complex search infrastructure.

### 2.15.8 CI/CD and repository quality gates

**DEC-022 — Proposed: mandatory automated delivery gates.**

Every pull request must run applicable checks and block merge on failure:

- Web: dependency installation from lockfile, formatting, ESLint, TypeScript type-check, unit/component tests, production build and route/metadata checks.
- Rust: `cargo fmt --check`, Clippy with the agreed warning policy, unit tests, integration tests against temporary SQLite databases, migration validation and build.
- Contracts: OpenAPI lint/validation, generated-client drift check and breaking-change detection.
- Integration: API contract tests, web-to-API integration tests, authorization/privacy regression tests and representative cross-client contract checks.
- E2E: Playwright critical web journeys; Android instrumentation/UI tests for the agreed release scope.
- Security: dependency/advisory scanning, secret scanning, container image scanning and targeted static analysis. Findings need severity policy, owner and documented exception process.
- Packaging: reproducible Docker builds and smoke tests of the composed deployment.
- Documentation: validate links/references and ensure changed requirements, decisions and evidence are updated.

CI must not claim a check passed if it was skipped, unavailable or not applicable. Record tool versions and preserve test/build artifacts needed for review. Protect the default branch and require review for changes to contracts, migrations, security boundaries, privacy rules and production configuration.

### 2.15.9 Technical decision records

Each DEC record must include: ID, title, status, date, context/problem, constraints, considered options, selected/recommended option, rationale/evidence, consequences, implementation implications, owner/approver and reconsideration trigger. A Proposed decision is not an implementation instruction until approved by the authorized owner.

# 3. PRODUCTION

## 3.1 Deployment topology

**Proposed initial single-host deployment:**

-   Reverse proxy / TLS termination at the edge or host.
-   Docker container for Next.js web.
-   Docker container for Rust API.
-   Persistent host volume for SQLite and any local durable data.
-   Optional separate worker process/container from the same Rust
    codebase for scheduled jobs, only if operational isolation is
    needed.
-   External email and AI providers.
-   Automated encrypted off-host backups.

The web and API can be deployed on one host initially, but the SQLite
database must remain on the same host as the Rust process accessing it.
Do not run multiple API replicas against one SQLite WAL database over
shared network storage.

## 3.2 Docker and image requirements

-   Multi-stage Docker builds.
-   Minimal runtime images; non-root user.
-   Pinned base image versions and dependency lockfiles.
-   No build tools or compilers in runtime images unless required.
-   Health check endpoints and container health checks.
-   Graceful shutdown and request draining.
-   Read-only root filesystem where practical; explicit writable paths
    only.
-   Resource limits and restart policy.
-   Secrets injected at runtime, not baked into image.
-   Separate development and production Compose configurations.
-   Docker Compose may orchestrate a single-host production deployment;
    it is not a high-availability scheduler.
-   Use immutable image tags or digests for release traceability.

## 3.3 Environments

  -----------------------------------------------------------------------
  Environment             Purpose                 Data
  ----------------------- ----------------------- -----------------------
  Local                   Developer/agent         Synthetic or explicitly
                          implementation          sanitized

  CI                      Build, lint,            Ephemeral fixtures
                          unit/integration/e2e    
                          tests                   

  Staging                 Release candidate and   Synthetic or approved
                          operational rehearsal   anonymized

  Production              Live directory and      Real
                          services                personal/professional
                                                  data
  -----------------------------------------------------------------------

Production data must never be copied into development or AI testing
fixtures without explicit authorization and appropriate
minimization/anonymization.

## 3.4 Configuration and secrets

Required configuration categories: - Public web URL and API base URL. -
Database path and SQLite connection settings. - Session/authentication
secrets. - Email provider credentials. - AI provider credentials and
model configuration. - Rate-limit and quota configuration. - Allowed
origins and trusted proxy settings. - Logging/monitoring
configuration. - Backup destination and encryption configuration. -
Locale defaults and supported locale list.

Startup must fail safely when required configuration is absent or
invalid. Secrets must be rotated with documented procedures. Never print
secret values during startup or diagnostics.

## 3.5 Database migration and release

-   Versioned SQL migrations committed with the backend.
-   Migration runs as a controlled release step, not concurrently in
    every application replica.
-   Backup before destructive or irreversible migrations.
-   Expand/migrate/contract approach for compatibility where old and new
    app versions may overlap.
-   Migration must be tested against a production-like copy and
    representative old schema.
-   Define rollback limits: some schema/data transformations cannot be
    safely reversed; use forward repair where required.
-   Record migration version and release identifier.
-   Android clients may lag behind backend deployment; maintain
    backward-compatible API behavior for the supported client window.

## 3.6 Backup, recovery and continuity

-   Automated encrypted backups to a separate failure domain.
-   SQLite online backup API or a coordinated consistent snapshot.
-   Include database integrity validation and restore verification.
-   Define RPO and RTO before production launch; values are Pending.
-   Test restoration into an isolated environment.
-   Define recovery procedure for database corruption, accidental
    deletion, compromised credentials, bad release and provider outage.
-   Preserve audit and consent records according to approved retention
    policy.
-   Backups must have retention and deletion policy; do not claim
    deletion completion while recoverable backup copies remain within
    the documented backup lifecycle.

## 3.7 Monitoring and operations

Monitor: - HTTP request rate, latency, status distribution and
saturation. - Rust process health, memory, CPU, panic/restart count. -
SQLite file size, WAL size, lock/busy errors, write latency and
migration status. - Search latency and no-result/error rates. -
Authentication failures, password-reset anomalies and abuse signals. -
AI request count, quota rejection, provider latency, error rate and
cost. - Email delivery/bounce/failure rates. - Backup age, backup
success and last successful restore rehearsal. - Profile
publication/unpublication and moderation queue age. - Localization
missing-key errors.

Logs must be structured and correlated, with secrets and unnecessary
personal data redacted. Define alert thresholds from baseline and
operational risk, not arbitrary values.

## 3.8 Scheduled jobs

Potential jobs: - Email verification and password reset expiry
cleanup. - Profile freshness reminders. - Expired sessions and token
cleanup. - Profile publication/cache revalidation. - AI quota accounting
and retention cleanup. - Consent and deletion request processing. -
Backup verification and integrity checks. - Moderation queue reminders.

Jobs must be idempotent, observable, bounded, retry-safe and auditable.
For every job, define owner, schedule, lock/overlap behavior, failure
handling and replay procedure.

## 3.9 Support and incident handling

-   Publish support/contact route and response expectations after owner
    approval.
-   Classify incidents by privacy/security, availability, data
    integrity, abuse, AI-provider failure and content issue.
-   Security/privacy incidents trigger restricted access, evidence
    preservation, containment and appropriate legal/privacy review.
-   Maintain incident timeline, impact, affected records, response
    owner, corrective actions and follow-up checks.
-   Do not expose candidate information in support tickets beyond what
    is necessary.

## 3.10 Retirement and portability

-   Candidate can request account/profile deletion subject to approved
    legal and retention obligations.
-   Provide export of candidate-owned profile data in a documented
    format.
-   Provide database and media export procedures for platform migration.
-   Provider adapters must permit replacement of email and AI vendors.
-   Define public URL redirects or tombstones when profiles are removed,
    subject to privacy policy.
-   Define end-of-service process for recruitment engagements and
    candidate data.

------------------------------------------------------------------------


## 3.11 Operational architecture refinements

### 3.11.1 Service health and readiness

- Expose separate liveness and readiness checks for the Rust API, web application and worker. Liveness indicates process health; readiness indicates ability to serve safely, including required configuration and database access.
- Health endpoints must not reveal secrets, filesystem paths, SQL errors, provider credentials or detailed infrastructure topology.
- A worker must expose heartbeat and queue progress independently from API health.
- Deployment orchestration must not route traffic to an instance before readiness succeeds.

### 3.11.2 SQLite operations and concurrency limits

- Treat the SQLite database as a durable single-writer-oriented store. Keep database and WAL files on a supported local persistent filesystem; do not place a live WAL database on generic network/shared filesystems.
- Document journal mode, synchronous policy, busy timeout, connection/pool limits, checkpoint strategy and backup procedure. These settings require validation against the actual hosting filesystem and durability objectives.
- Monitor database size, WAL size, checkpoint duration, busy/locked errors, write latency, long-running transactions and free disk space.
- Keep transactions short and bounded. Never perform network calls while holding a database transaction.
- Define disk-full behavior, migration failure recovery and restore procedure. A failed migration must not leave the service accepting writes against an unknown schema state.
- Before scaling API replicas, verify that the selected storage topology and SQLite access model support it. Do not assume that multiple containers mounting one shared database file is safe.

### 3.11.3 Backup and restore acceptance

- Backups must be consistent with SQLite's selected journal mode; use a supported SQLite backup mechanism or a quiesced/snapshot procedure rather than copying a live database file blindly.
- Encrypt backups at rest and in transit; restrict access and retention; keep at least one copy outside the primary failure domain.
- Define and approve RPO/RTO targets before production launch.
- Perform scheduled restore drills into an isolated environment. Verify schema version, integrity, representative account/profile records, public visibility state, job/outbox consistency and application startup.
- Record backup age, last successful backup, last restore drill and restore duration. A backup that has never been restored is not proven recoverable.

### 3.11.4 Cache and CDN operations

- CDN/reverse-proxy caching must follow the privacy-aware cache policy in PROJECT 2.15.5.
- Configure explicit cache-control headers by route/data class; authenticated responses must not be accidentally cached as public.
- Purge/revalidation operations must be observable, retryable and correlated with the originating mutation.
- Establish a safe fallback for purge provider failure, including alerts and temporary bypass/no-store behavior for affected routes.

### 3.11.5 Worker operations

- Deploy worker code from the same release version as the API unless compatibility is explicitly guaranteed.
- Define graceful shutdown: stop claiming new jobs, finish or safely release leased jobs, and avoid marking incomplete work as successful.
- Alert on queue age, repeated retries, dead-letter growth, expired leases and missing worker heartbeat.
- Provide audited operator actions for retry, cancel or inspect, with access control and idempotency safeguards.

### 3.11.6 Release, rollback and forward recovery

- Build immutable, versioned images and record source commit, build provenance, dependency lockfiles and migration version.
- Prefer expand/contract database migrations: deploy backward-compatible schema changes first, deploy code that uses them, then remove obsolete schema only in a later approved release.
- Define which migrations are reversible and which require forward recovery. Do not promise rollback when data transformations are destructive or irreversible.
- Release checklist includes backup status, migration plan, compatibility checks, health checks, smoke tests, cache invalidation, worker compatibility and rollback/forward-recovery owner.
- Keep a release record linking artifact digest, commit SHA, migration version, approvals, verification evidence and operational outcome.

# 4. PROOF

## 4.1 Verification strategy

PROOF distinguishes: - **Verification:** implementation satisfies
written requirements and contracts. - **Validation:** product is useful
for candidates, recruiters and companies in real workflows. -
**Evidence:** actual, revision-bound output from an executed check.

No tests have been run as part of this specification. All checks below
are planned and therefore `Not run / Unverified`.

## 4.2 Traceability

Every `REQ-*` and `NFR-*` must link to: 1. One or more acceptance
criteria (`AC-*`). 2. The relevant architecture/API/data decision
(`DEC-*`, `CON-*`). 3. One or more verification checks (`CHK-*`). 4. An
owner and status in PROCESS.

### Initial acceptance criteria

  -----------------------------------------------------------------------
  AC ID                               Observable acceptance
  ----------------------------------- -----------------------------------
  AC-001                              Anonymous visitor can open the
                                      localized homepage and public
                                      directory in each of the six
                                      supported locales.

  AC-002                              Candidate can register, verify
                                      account, sign in and recover access
                                      using the approved authentication
                                      flow.

  AC-003                              Candidate can create and preview a
                                      profile before publication.

  AC-004                              Candidate can publish and unpublish
                                      a profile; public search and
                                      profile routes reflect the change
                                      within the approved cache window.

  AC-005                              Public profile displays only
                                      approved public fields and
                                      professional links.

  AC-006                              Automated API tests prove email and
                                      telephone fields are absent from
                                      public responses, HTML, search
                                      facets, logs and error output.

  AC-007                              Search filters return only matching
                                      public profiles and do not leak
                                      private fields.

  AC-008                              Candidate A cannot read or modify
                                      Candidate B's private profile data.

  AC-009                              Recruiter/anonymous visitor cannot
                                      retrieve private contact details
                                      through guessed IDs, query
                                      parameters, alternate API routes or
                                      cached responses.

  AC-010                              Admin moderation actions require
                                      the appropriate role and create
                                      audit records.

  AC-011                              Company service inquiry creates a
                                      lead and does not disclose
                                      candidate private contact details.

  AC-012                              Candidate can use AI resources
                                      without payment and receives clear
                                      disclosure of AI processing and
                                      limitations.

  AC-013                              AI provider timeout, quota
                                      exhaustion and invalid output are
                                      handled without corrupting profile
                                      state or leaking sensitive inputs.

  AC-014                              Web and Android clients show
                                      consistent profile and visibility
                                      state after a successful mutation
                                      and subsequent refresh.

  AC-015                              All public pages have localized
                                      title, description, canonical URL
                                      and language metadata.

  AC-016                              Locale switch preserves the
                                      corresponding page where a
                                      translation exists and provides a
                                      safe fallback where it does not.

  AC-017                              Production container restart does
                                      not lose committed profile data.

  AC-018                              A tested backup can be restored and
                                      passes SQLite integrity validation.

  AC-019                              Candidate deletion/export requests
                                      follow the approved lifecycle and
                                      are auditable.

  AC-020                              Keyboard-only and screen-reader
                                      users can complete core directory
                                      and candidate journeys within the
                                      approved accessibility scope.
  -----------------------------------------------------------------------

## 4.3 Test levels

### Unit tests

-   Domain rules for profile visibility, publication and ownership.
-   Field classification and public DTO construction.
-   Search filter validation and query semantics.
-   Locale resolution and fallback.
-   Consent state transitions.
-   AI quota accounting and redaction.
-   Authentication token/session lifecycle.
-   Job idempotency.

### Backend integration tests

-   SQLite migrations from empty and prior supported schema.
-   Foreign-key enforcement and transaction boundaries.
-   REST contract schemas and status/error behavior.
-   Authorization and IDOR negative cases.
-   Search query correctness and pagination stability.
-   Cache invalidation events.
-   Rate limiting and idempotency.
-   Email/AI adapters using fakes or controlled test providers.

### Web tests

-   Component tests for profile form, search filters, locale switcher
    and privacy controls.
-   Playwright journeys for candidate onboarding, profile publication,
    recruiter search, service inquiry and AI resource failure.
-   SSR/SSG rendering and metadata inspection.
-   Public/private cache isolation.
-   Keyboard navigation, focus and validation announcements.

### Android tests

-   ViewModel state and coroutine tests.
-   Repository/API mapping tests.
-   Compose UI tests for core screens.
-   Navigation and deep-link tests.
-   Authentication and session-expiry behavior.
-   Offline/poor-network error states.
-   Macrobenchmark for startup and critical screen rendering.

### Security and abuse tests

-   Public API contact-field leakage.
-   Horizontal and vertical privilege escalation.
-   Credential stuffing/rate-limit behavior.
-   CSRF/XSS/SSRF/open redirect checks.
-   Malicious profile URLs and uploaded files if uploads exist.
-   Prompt injection and sensitive-data exfiltration scenarios for AI
    features.
-   Enumeration and scraping resistance.
-   Admin audit integrity and least-privilege behavior.

### Operational tests

-   Docker startup, health checks and graceful shutdown.
-   Persistent volume behavior across container replacement.
-   Backup/restore and database integrity.
-   Migration interruption and recovery.
-   Provider outage and retry behavior.
-   SQLite lock contention and load behavior.
-   Disk-full and backup-destination failure handling.

## 4.4 Representative scenarios

  -----------------------------------------------------------------------
  Scenario ID             Initial state / input   Expected outcome
  ----------------------- ----------------------- -----------------------
  SCN-001                 Public profile with all Public response and
                          private contact fields  HTML exclude private
                          populated in account    contact fields
                          storage                 

  SCN-002                 Candidate switches      Profile disappears from
                          profile to hidden       public search and
                                                  direct route according
                                                  to cache policy

  SCN-003                 Anonymous user guesses  No private data or
                          another candidate's     unauthorized mutation
                          internal identifier     

  SCN-004                 Search query contains   Documented
                          accents, mixed case and normalization and
                          partial skill names     matching behavior

  SCN-005                 Candidate selects       UI is German; biography
                          German locale but       is clearly identified
                          profile biography       in original language or
                          exists only in          safe approved fallback
                          Portuguese              

  SCN-006                 AI provider times out   User receives
                          after request           recoverable error;
                          submission              quota/usage accounting
                                                  follows defined outcome
                                                  semantics

  SCN-007                 Same service inquiry is Duplicate behavior
                          submitted twice due to  follows idempotency
                          network retry           contract

  SCN-008                 Two concurrent profile  Conflict is detected or
                          edits target the same   deterministic update
                          version                 policy is applied; no
                                                  silent lost update

  SCN-009                 API container is        Previously committed
                          replaced while SQLite   records remain
                          volume persists         available

  SCN-010                 Backup restore is       Original production
                          interrupted             data remains
                                                  unaffected; recovery
                                                  can resume safely

  SCN-011                 Candidate withdraws     Future requests for
                          consent for an AI       that purpose are
                          purpose                 blocked and applicable
                                                  retention/deletion
                                                  workflow begins

  SCN-012                 User submits            Document treated as
                          prompt-injection text   untrusted input; system
                          inside a résumé         instructions and other
                                                  users' data remain
                                                  protected
  -----------------------------------------------------------------------

## 4.5 Performance and capacity evidence

Numeric targets are Pending until hosting budget, expected traffic and
baseline are known. Before launch: - Measure public profile TTFB and
page rendering under representative geography. - Measure directory
search latency at representative profile counts and filter
combinations. - Measure API p50/p95/p99 latency and error rates. -
Measure SQLite write contention and WAL growth under concurrent
candidate updates. - Measure AI provider cost and latency per
resource. - Measure Android startup and key screen rendering. - Record
hardware, data volume, test duration, concurrency, build revision and
limitations.

Do not claim that SQLite is adequate at a particular scale without load
evidence. Define a migration trigger based on measured write contention,
availability, backup/restore duration and resource saturation.

## 4.6 Product validation

Before broad launch, conduct moderated or observed tasks with: -
Brazilian developers in different roles and seniority levels. -
Recruiters searching for specific skills and experience. - Companies
interested in Brazilian and international hiring. - Candidates who want
international opportunities and English support.

Validate: - Whether candidates understand public/private profile
boundaries. - Whether recruiters can find relevant professionals without
contact details. - Whether profile fields are sufficiently expressive
without becoming burdensome. - Whether filters match real recruiting
language. - Whether six-language navigation and content are
understandable. - Whether AI resources provide useful feedback without
fabricating candidate experience. - Whether the free directory creates
enough value to motivate profile maintenance.

Record participant consent, sample limitations and findings. Do not
claim market validation from internal review alone.

## 4.7 Evidence record template

Each executed check must record: - Check ID and linked
requirement/acceptance criterion. - Exact commit SHA, build artifact and
dependency versions. - Environment and configuration. - Fixture/data
version and source. - Exact command or reproducible manual steps. -
Expected oracle and its basis. - Executor and timestamp. - Actual
observation and relevant evidence location. - Result: Pass / Fail /
Unverified. - Deviations, limitations and follow-up.

Before execution: `Execution = Not run`, `Observation = Not observed`,
`Result = Unverified`, `Evidence = None`.

------------------------------------------------------------------------


## 4.8 Additional architecture and privacy proof obligations

The following checks extend the existing acceptance criteria and must receive stable CHK/AC identifiers when adopted into the active change. They are proposed additions, not evidence that tests have already run.

### API contract and client generation

- Validate the canonical OpenAPI file and reject invalid or unreviewed breaking changes.
- Regenerate TypeScript and Kotlin clients in CI and fail if generated output differs from committed output (or use a documented generated-artifact policy).
- Verify that every public endpoint documents authentication, authorization, validation, pagination and error behavior.
- Verify that API errors contain stable codes and correlation IDs but no stack traces, SQL text, secrets or private fields.

### Cross-client consistency

- Execute the same representative profile creation, update, publication, unpublication and visibility scenarios through web and Android clients; assert equivalent domain outcomes.
- Verify that server-side rendering and browser interactions use the same backend authorization and business rules.
- Verify that generated client types cannot be mistaken for or directly expose persistence/domain entities.

### Privacy and cache isolation

- Create test fixtures containing private email/telephone values and assert that they do not occur in public API responses, rendered HTML, metadata, JSON-LD, search indexes, sitemap entries, cache payloads, logs, analytics events or error messages.
- Test two authenticated users against the same routes and cache keys to detect cross-account response leakage.
- Test role separation among candidate, recruiter, company, editor, mentor and administrator.
- Verify unpublishing and privacy tightening remove the profile from public search, sitemap, cached pages and alternate locales within the approved exposure window.
- Verify private contact information is disclosed only through an explicitly authorized and consented workflow, if such a workflow is approved.

### Search and taxonomy

- Verify that deprecated taxonomy identifiers are handled according to documented migration rules and do not silently disappear from existing profiles.
- Test Portuguese accents, case normalization, synonyms, multilingual labels and mixed-language skill terms.
- Verify that unpublished, suspended, blocked or otherwise ineligible profiles cannot leak through search ranking, pagination totals, suggestions or cached result pages.
- Benchmark representative search/filter combinations against an agreed dataset and record query plans and latency distributions.

### Jobs and outbox

- Simulate process termination before claim, after claim, during external I/O and after external success but before local acknowledgment.
- Verify idempotency prevents duplicate emails, duplicate contact requests and duplicate billable AI operations where provider semantics allow.
- Verify retry limits, backoff, lease expiry, dead-letter handling, payload version compatibility and operator retry authorization.
- Verify domain mutation and outbox record commit atomically.
- Run contention tests with the expected worker/API concurrency and record SQLite busy/locked behavior.

### SEO and rendering

- Crawl representative localized public routes and verify status codes, canonical URLs, `hreflang`, robots directives, sitemap membership, metadata, Open Graph and structured data.
- Verify pages intended for indexing return meaningful server-rendered HTML without requiring client-side JavaScript to discover the primary content.
- Verify private, draft, unpublished, administrative and account pages are excluded from indexing and do not expose sensitive content in metadata or structured data.
- Verify stable slugs, redirect behavior after slug changes and correct canonicalization of query/filter variants.

### Delivery pipeline

- Demonstrate that a clean checkout can run documented quality gates and produce deployable artifacts using pinned toolchain versions.
- Demonstrate that a deliberately invalid OpenAPI change, failing migration, TypeScript error, Rust lint/test failure, privacy regression and failing critical E2E test each block the release path.
- Preserve evidence with commit SHA, tool versions, command, result, timestamp and artifact references.

# 5. PROCESS

## 5.1 Governance and authority

  -----------------------------------------------------------------------
  Responsibility          Accountable party       Boundary
  ----------------------- ----------------------- -----------------------
  Product vision,         Product owner           Approves consequential
  priorities and business                         product and commercial
  policy                                          decisions

  Architecture and        Technical lead /        May make reversible
  technical standards     delegated engineering   technical decisions
                          agent                   within approved
                                                  constraints

  Specification ownership PentaPRO orchestrator / Maintains IDs, status,
                          specification owner     links and cross-pillar
                                                  consistency

  Implementation          Assigned                Implements only
                          developer/agent         authorized scope and
                                                  contracts

  Security review         Security reviewer       Reviews threat model,
                                                  controls and evidence;
                                                  cannot self-approve
                                                  business risk

  QA / verification       QA owner or independent Executes and records
                          reviewer                checks; does not
                                                  silently change
                                                  acceptance criteria

  Release operator        Explicitly authorized   Deploys only within
                          operator                approved release
                                                  authority

  Data/privacy decisions  Product owner with      Determines policy and
                          qualified legal/privacy obtains
                          advice where needed     jurisdiction-specific
                                                  review

  Localization            Language editor /       Approves translations
                          reviewer                and locale-specific
                                                  content
  -----------------------------------------------------------------------

Developer authorization is required before an agent changes its own
governance, authority, role definitions or approval boundaries. A role
profile or skill does not independently grant execution authority.

## 5.2 PentaPRO lifecycle

1.  **Discover:** inspect project context and evidence; separate facts,
    hypotheses and decisions.
2.  **Specify:** create/update the six active-change files; preserve
    stable IDs and mark unknowns Pending.
3.  **Review specification:** reconstruct intended behavior from
    artifacts; check all five pillars and trace consequential
    requirements across them.
4.  **Plan:** define tasks, dependencies, owners, checks and authority.
5.  **Implement:** execute authorized tasks; keep code changes traceable
    to requirements.
6.  **Verify:** run scoped checks and record exact revision-bound
    evidence.
7.  **Review:** perform independent peer/security/architecture review as
    applicable.
8.  **Accept:** present verified result and residual gaps to the product
    owner.
9.  **Consolidate:** only after explicit acceptance, reconcile accepted
    change into the baseline.
10. **Archive and deliver:** archive the accepted change, record
    delivery state and handoff. Commit/push/deploy authority remains
    governed by the user's explicit instruction and current PentaPRO
    policy.

## 5.3 Artifact registry

### Canonical specification artifacts

  ---------------------------------------------------------------------------------------------------------------------------
  Artifact                Canonical location                                                          Owner
  ----------------------- --------------------------------------------------------------------------- -----------------------
  Product baseline        `pentapro/product/`                                                         Specification owner

  Project baseline        `pentapro/project/`                                                         Specification owner

  Production baseline     `pentapro/production/`                                                      Specification owner

  Proof baseline          `pentapro/proof/`                                                           Specification owner

  Process baseline        `pentapro/process/`                                                         Specification owner

  Active change overview  `pentapro/changes/<change>/change.md`                                       Orchestrator

  Active change pillar    `pentapro/changes/<change>/{product,project,production,proof,process}.md`   Specification owner
  records                                                                                             

  API contract            `contracts/openapi/`                                                        Backend/API owner

  Data model and          `services/api/migrations/` and linked data dictionary                       Backend owner
  migrations                                                                                          

  ADRs                    `docs/decisions/`                                                           Technical lead

  Threat model            `docs/security/`                                                            Security owner

  Operations runbooks     `docs/operations/`                                                          Operations owner

  Test evidence           `pentapro/changes/<change>/proof.md` and linked CI artifacts                QA owner

  Agent instructions      `AGENTS.md`                                                                 Orchestrator / project
                                                                                                      owner
  ---------------------------------------------------------------------------------------------------------------------------

The exact PentaPRO folder layout and templates should be initialized
from the current `penta-pro` skill, not recreated from memory. Root
baseline files remain Pending until approved consolidation.

## 5.4 Requirement and decision conventions

-   Preserve the IDs in this draft as proposed initial IDs; check
    collisions before adopting them.
-   Requirement IDs: `REQ-PROD-NNN`, `NFR-NNN`.
-   Acceptance criteria: `AC-NNN`.
-   Scenario IDs: `SCN-NNN`.
-   Decision IDs: `DEC-NNN`.
-   Dependency IDs: `DEP-NNN`.
-   Risk IDs: `RISK-NNN`.
-   Assumption IDs: `ASM-NNN`.
-   Open question IDs: `OPEN-NNN`.
-   Contract IDs: `CON-NNN`.
-   Check IDs: `CHK-NNN`.
-   Objective/metric IDs: `OBJ-NNN`, `MET-NNN`.
-   Task IDs: `TASK-NNN`.
-   Keep identifiers stable; retire/supersede explicitly rather than
    reusing them.
-   Each requirement records source, owner, priority, confirmation
    state, increment, acceptance and proof links.
-   Each decision records context, options, evidence,
    selected/recommended option, authority, consequences and
    reconsideration trigger.

## 5.5 Definition of Ready

A feature/increment is ready for implementation only when: -
User/problem and expected outcome are stated. - Scope and exclusions are
explicit. - Requirements and acceptance criteria are observable. -
Relevant privacy/security/accessibility/localization concerns are
screened. - API/data/UI contracts are sufficiently defined. -
Dependencies and risks have owners and resolution paths. - Failure,
empty, loading, duplicate, retry and recovery behavior is specified
where material. - Required test methods and evidence are planned. -
Implementation authority and task owner are explicit. - Production
impact, deployment and rollback/recovery are considered.

A feature can proceed with documented non-blocking Pending items only
when the owner and authority explicitly accept that boundary. A missing
decision that could cause privacy disclosure, irreversible data loss or
unauthorized access blocks implementation of the affected behavior.

## 5.6 Definition of Done

A task is done only when: - Code implements the accepted requirement and
contracts. - Formatting, lint and relevant static checks pass. - Tests
are added/updated and executed as required. - Security/privacy-sensitive
paths have negative tests. - API/OpenAPI and client compatibility are
checked. - Documentation and operational procedures are updated. -
Evidence records identify the exact revision. - No unapproved scope
expansion or hidden behavior change remains. - Reviewer findings are
resolved or explicitly accepted by the authorized owner. - Deployment
and product acceptance are not falsely implied by local test success.

## 5.7 Task workflow

Suggested states:
`Pending → Ready → In Progress → Review → Verification → Accepted → Archived`

Additional terminal/exception states: `Blocked`, `Deferred`,
`Cancelled`, `Failed`, `Superseded`.

Every task records: - ID, title and intended outcome. - Linked
requirements/acceptance criteria. - Owner and reviewer. -
Dependencies. - Allowed files/scope. - Required checks. - Authority and
stop conditions. - Current state and next action. - Evidence and
revision.

## 5.8 AI agent execution and audit

-   Agents must read `AGENTS.md`, relevant PentaPRO records and
    applicable skills before work.
-   Agent outputs are proposals until reviewed according to the task's
    authority.
-   No agent may self-expand scope, grant itself permissions or modify
    governance without developer authorization.
-   Record AI prompts verbatim in `AGENTS.log` before execution, as
    previously requested for the user's projects; if mandatory logging
    cannot be performed, the affected agent workflow must stop rather
    than execute unlogged prompts.
-   Keep credentials, unnecessary personal data and private candidate
    records out of prompts and logs.
-   Record model/tool identity, task ID, input snapshot, output/evidence
    and relevant execution events where the project's audit policy
    requires it.
-   Distinguish agent-generated suggestions from user-confirmed
    decisions.
-   A successful agent response is not evidence that a task passed its
    checks.

## 5.9 Change control

-   Every material change gets a unique active-change directory.
-   Inspect current baseline, active changes and repository status
    before editing.
-   Identify affected requirement IDs, scenarios, contracts, migrations
    and public API consumers.
-   Preserve unrelated edits and histories.
-   Review all affected pillars; do not restart settled work
    unnecessarily.
-   Before multi-file consolidation, record source revision, owner,
    intended files and pending reconciliation.
-   Stop on conflicting concurrent changes or unclear authority.
-   After explicit result acceptance, reconcile accepted content into
    baseline, inspect resulting links and IDs, and archive without
    overwriting.
-   Mark evidence stale if the implementation snapshot changes.

## 5.10 Release and handoff gates

### Gate G1 --- Specification readiness

Five pillars reviewed; blocking questions resolved or explicitly
excluded; traceability established.

### Gate G2 --- Implementation readiness

Definition of Ready satisfied; dependencies and authority confirmed.

### Gate G3 --- Verification readiness

Build, tests, security and operational checks scoped; evidence plan
executable.

### Gate G4 --- Release readiness

No unresolved critical defects; migrations, backup,
rollback/forward-recovery, monitoring and support are ready.

### Gate G5 --- Product acceptance

Owner reviews demonstrated behavior, evidence, limitations and residual
risks.

### Gate G6 --- Consolidation and archive

Explicit acceptance authorizes baseline reconciliation and archival
under the current PentaPRO change contract. Deployment, merge and
publication remain separate permissions unless expressly granted.

## 5.11 Initial implementation work packages

  -----------------------------------------------------------------------
  Task                    Work package            Dependencies
  ----------------------- ----------------------- -----------------------
  TASK-001                Confirm product         Owner decisions
                          questions and first     
                          increment               

  TASK-002                Initialize PentaPRO     TASK-001
                          project records and     
                          repository              

  TASK-003                Establish monorepo, CI, TASK-002
                          lint and build gates    

  TASK-004                Define data dictionary, TASK-001
                          privacy classification  
                          and threat model        

  TASK-005                Define OpenAPI contract TASK-004
                          and taxonomy model      

  TASK-006                Implement Rust API      TASK-003, TASK-005
                          skeleton, migrations    
                          and health endpoints    

  TASK-007                Implement identity,     TASK-006
                          sessions and account    
                          recovery                

  TASK-008                Implement candidate     TASK-007
                          profile lifecycle and   
                          public DTOs             

  TASK-009                Implement directory     TASK-008
                          search and filters      

  TASK-010                Implement Next.js       TASK-005, TASK-009
                          localized public site   
                          and profile pages       

  TASK-011                Implement candidate     TASK-007, TASK-008
                          dashboard and profile   
                          editor                  

  TASK-012                Implement admin         TASK-008
                          moderation and audit    

  TASK-013                Implement service       TASK-006
                          inquiry workflow        

  TASK-014                Implement Android       TASK-005, TASK-007
                          foundation and          
                          authentication          

  TASK-015                Implement Android       TASK-014, TASK-008,
                          profile and directory   TASK-009
                          journeys                

  TASK-016                Implement SEO, sitemap, TASK-010
                          locale metadata and     
                          cache invalidation      

  TASK-017                Implement Docker        TASK-006, TASK-010
                          deployment and          
                          persistent SQLite       
                          operations              

  TASK-018                Execute security,       TASK-008--017
                          privacy, accessibility  
                          and recovery checks     

  TASK-019                Pilot with candidates   TASK-010--018
                          and recruiters;         
                          validate usability      

  TASK-020                Owner acceptance,       TASK-018, TASK-019
                          baseline consolidation  
                          and archive             
  -----------------------------------------------------------------------

------------------------------------------------------------------------


## 5.12 Additional governance for architecture and delivery

### 5.12.1 Decision status and approval boundaries

- The recommendations introduced in specification version 0.2.0 are Proposed unless the product owner explicitly approves them.
- Do not convert a recommendation into a Confirmed decision merely because it appears in this document or is technically conventional.
- Record approval in the relevant active-change artifact and decision record, including approver and date.
- Any implementation that materially changes privacy boundaries, public API compatibility, data retention, deployment topology, authentication or irreversible data handling requires explicit review before merge.

### 5.12.2 Architecture review triggers

Request an architecture review when a change:

- adds a new deployable service or external infrastructure dependency;
- crosses a module boundary or introduces direct cross-module database access;
- changes API contracts or generated-client configuration;
- changes authentication, authorization, session or personal-data handling;
- changes SQLite journal, concurrency, backup or migration behavior;
- adds a cache/CDN layer or changes public/private cache classification;
- adds a job type with external side effects or billing implications;
- changes SEO canonicalization, localization routing or indexability;
- introduces a new AI provider, model, data transfer or retention behavior.

### 5.12.3 Required pull-request evidence

Each implementation PR should identify requirement/task IDs, affected modules, API/schema changes, migration impact, privacy/security impact, tests executed and results, operational impact, documentation updates and rollback/forward-recovery considerations. Link CI evidence to the exact commit SHA. “Tested” without a reproducible command/result is insufficient.

### 5.12.4 Prompt and agent execution controls

- Preserve the existing requirement that every AI prompt be written verbatim to `./AGENTS.log` before execution; if the write fails, the agent must stop before executing the prompt.
- The log must distinguish prompt content from tool output and must not silently redact or rewrite the prompt. Secrets must not be placed in prompts; if a secret is accidentally included, follow the security incident procedure rather than silently editing the audit record.
- Record agent identity, model/provider when available, task/change ID, timestamp, execution result and referenced commit/evidence in an associated execution record without changing the verbatim prompt text.
- Agent-generated changes to agent instructions, skills, permissions, policies or governance require explicit developer authorization and review.
- Agents may propose architecture decisions and update draft artifacts, but cannot approve their own decisions, waive gates or mark product acceptance on behalf of the owner.

### 5.12.5 Dependency and toolchain control

- Pin runtime, compiler, package manager, generator, container base image and CI action versions where practical.
- Commit lockfiles and use frozen/locked installation modes in CI.
- Review dependency additions for maintenance status, license, security posture, transitive footprint and operational necessity.
- Record approved exceptions, including owner, scope, compensating controls and expiration/review date.

# 6. Pending decisions and risks

The following items must not be silently decided by implementation
agents.

## 6.1 Product-owner decisions

  --------------------------------------------------------------------------------
  ID                Question            Why it matters    Suggested default
  ----------------- ------------------- ----------------- ------------------------
  OPEN-001          Is profile creation Determines        Start with software
                    open to every IT    taxonomy,         development and adjacent
                    professional or     onboarding and    engineering/IT roles,
                    initially limited   positioning       but approve exact role
                    to software                           scope
                    developers?                           

  OPEN-002          Must every profile  Affects trust,    Automated validation +
                    be manually         abuse and         report workflow; manual
                    moderated before    operational       review for
                    publication?        workload          flagged/high-risk cases

  OPEN-003          Can anonymous       Defines           Yes, with rate limits
                    visitors search all discoverability   and public-only DTOs
                    public profiles?    and abuse surface 

  OPEN-004          Will recruiters     Changes auth,     Defer advanced recruiter
                    need accounts for   privacy and       accounts; keep public
                    saved searches and  product scope     search
                    shortlists?                           

  OPEN-005          Will DevDir provide Defines contact   Yes, only after
                    a mediated contact  workflow without  anti-spam and consent
                    form?               exposing          design
                                        email/phone       

  OPEN-006          Which profile       Affects           Minimal profile first;
                    fields are          activation and    make
                    mandatory?          quality           sensitive/nonessential
                                                          fields optional

  OPEN-007          Which availability  Critical for      Define controlled
                    and contract        matching and      taxonomy before
                    categories are      international     implementation
                    supported?          sourcing          

  OPEN-008          Are résumé files    Affects storage,  Start with links and
                    uploaded or only    malware scanning  structured profile;
                    external links?     and AI processing defer uploads

  OPEN-009          Are AI career       Affects abuse and Require account for AI
                    resources available cost control      usage; public directory
                    without login?                        remains open

  OPEN-010          Which AI            Required for      Pending provider
                    provider/model and  production cost   evaluation and budget
                    monthly cost        and privacy       
                    ceiling are                           
                    acceptable?                           

  OPEN-011          Are profile         Affects trust and Original content with
                    translations        search quality    language label; optional
                    human-authored,                       AI translation only
                    machine-assisted or                   after review
                    original-language                     
                    only?                                 

  OPEN-012          What is the default Affects root URL  Detect preference;
                    locale?             and browser       likely `pt-BR` for
                                        routing           Brazil, with English
                                                          available

  OPEN-013          Which Android       Controls parity   Candidate profile +
                    features are        and delivery      directory + resources;
                    required for first  scope             admin/recruiter tools
                    public release?                       web-only

  OPEN-014          How are commercial  Affects lead      Keep service inquiry
                    services priced and pipeline, terms   only until commercial
                    contracted?         and revenue model model is approved

  OPEN-015          Will DevDir         Material legal,   Pending qualified
                    directly            tax and           legal/accounting review
                    employ/contract     operational       
                    professionals for   consequences      
                    outsourcing or only                   
                    introduce parties?                    

  OPEN-016          Which countries are Affects           Start with global
                    initial targets for localization,     English-language
                    international       time zones,       discovery; prioritize
                    recruitment?        compliance and    countries after market
                                        marketing         research

  OPEN-017          What is the hosting Determines        Single-host Docker
                    provider, budget    resource limits   deployment only after
                    and expected        and SQLite        backup and restore
                    traffic?            suitability       validation

  OPEN-018          What are the        Defines           Pending explicit
                    required RPO/RTO    production        operational commitment
                    and support hours?  resilience        
  --------------------------------------------------------------------------------

## 6.2 Principal risks

  -------------------------------------------------------------------------
  Risk ID                 Risk                      Mitigation / evidence
  ----------------------- ------------------------- -----------------------
  RISK-001                Private contact           Separate public DTOs,
                          information accidentally  automated leakage
                          exposed through API,      tests, threat model and
                          search, cache or logs     cache tests

  RISK-002                Fake profiles,            Email verification,
                          impersonation or          reporting, moderation,
                          misleading skills         provenance labels and
                                                    optional future
                                                    verification

  RISK-003                Scraping, spam and        Rate limits, bot
                          automated abuse           controls, anomaly
                                                    detection and
                                                    privacy-preserving
                                                    abuse response

  RISK-004                SQLite write contention   Load tests, monitoring,
                          or single-host failure    tested backups and
                          limits growth             documented PostgreSQL
                                                    migration trigger

  RISK-005                AI usage costs exceed     Quotas, rate limits,
                          free-service budget       provider adapter, cost
                                                    telemetry and hard
                                                    spend controls

  RISK-006                AI feedback invents       Grounding constraints,
                          candidate qualifications  explicit candidate
                                                    review and tests
                                                    against fabricated
                                                    claims

  RISK-007                Translation quality harms Native review,
                          professional presentation translation status and
                                                    locale QA

  RISK-008                Profiles become stale and Freshness indicator,
                          reduce recruiter trust    reminders, revalidation
                                                    and expiry policy

  RISK-009                International             Country-specific
                          recruitment/outsourcing   qualified
                          creates legal or tax      legal/accounting review
                          exposure                  before service launch

  RISK-010                Search results            Minimize sensitive
                          discriminate or unfairly  attributes, review
                          exclude candidates        ranking logic and test
                                                    outcomes

  RISK-011                Low initial profile       Seed ethically with
                          volume weakens directory  opt-in professionals,
                          utility                   community partnerships
                                                    and transparent launch

  RISK-012                External AI/email         Graceful degradation,
                          provider outage           adapter interfaces,
                          interrupts features       quotas and operational
                                                    alerts
  -------------------------------------------------------------------------

------------------------------------------------------------------------

# 7. Reference review and design implications

The following references were inspected to inform product patterns. They
are inspiration, not requirements to copy their business models or
interfaces.

  -------------------------------------------------------------------------------------------------
  Reference                                         Observed pattern        DevDir implication
  ------------------------------------------------- ----------------------- -----------------------
  Developer Directory Nigeria ---                   Named as the closest    Preserve the public
  `https://developerdirectory.com.ng/`              conceptual inspiration  developer-directory
                                                    by the product owner;   concept; conduct a
                                                    page content could not  manual product review
                                                    be reliably inspected   before detailed UX
                                                    in this research        decisions
                                                    session                 

  APinfo ---                                        APinfo search/reference Consider mediated
  `https://www.apinfo2.com/apinfo/inc/pesq9a.cfm`   pages were not directly candidate contact
                                                    accessible; its public  rather than exposing
                                                    FAQ describes résumé    contact details;
                                                    search, candidate       DevDir's stricter
                                                    contact mediation and   privacy policy remains
                                                    free candidate          authoritative
                                                    registration            

  Linked.com Members ---                            Public professional     Searchable member
  `https://linked.com/members`                      directory with search   directory and concise
                                                    by name, specialty or   profile cards are
                                                    city, public profiles   useful patterns
                                                    and profile links       

  ANETI --- `https://aneti.org.br/profissionais`    Professional IT         DevDir can connect
                                                    directory positioned as directory discovery
                                                    part of a national      with learning and
                                                    community with          professional
                                                    networking, training    development
                                                    and opportunities       

  Looker Brasil ---                                 Directory filters by    Strong reference for
  `https://lookerbrasil.com.br/comunidade`          name,                   structured filters,
                                                    specialty/technology,   skill tags and
                                                    company and             "available for
                                                    availability; profiles  opportunities"
                                                    show role, company,     indicator
                                                    location and skills     

  Workana --- `https://www.workana.com/freelancers` Freelancer discovery    Useful reference for
                                                    and project-oriented    freelancer discovery,
                                                    hiring marketplace      but DevDir is not
                                                                            initially a
                                                                            project-bidding
                                                                            marketplace
  -------------------------------------------------------------------------------------------------

### Research limitations

Some references were blocked or only partially accessible to automated
inspection. No claim is made that their current features have been
exhaustively audited. Before UI design is finalized, inspect the live
pages manually and record dated screenshots/observations in the project
research artifacts.

------------------------------------------------------------------------

# 8. Technical references

These sources support implementation choices and should be rechecked
when versions are pinned:

-   PentaPRO repository and current `penta-pro` skill:
    `https://github.com/teknolista/pentapro`
-   Next.js internationalization:
    `https://nextjs.org/docs/app/guides/internationalization`
-   Next.js Server and Client Components:
    `https://nextjs.org/docs/app/getting-started/server-and-client-components`
-   Next.js revalidation:
    `https://nextjs.org/docs/app/getting-started/revalidating`
-   shadcn/ui Next.js setup:
    `https://ui.shadcn.com/docs/installation/next`
-   Android architecture recommendations:
    `https://developer.android.com/topic/architecture/recommendations`
-   SQLite WAL: `https://sqlite.org/wal.html`
-   SQLite isolation and write concurrency:
    `https://sqlite.org/isolation.html`

## 8.1 Source-derived vs proposed decisions

-   The five PentaPRO pillars, change lifecycle, stable IDs, status
    vocabulary, review, evidence and consolidation rules are derived
    from the current PentaPRO repository/skill.
-   DevDir's purpose, free directory, privacy boundary, six locales,
    service offerings and selected technology stack are based on the
    product owner's statements.
-   Axum, SQLx, FTS5, `next-intl`, Hilt, Navigation 3, OpenAPI, Docker
    topology and proposed data model are technical recommendations, not
    previously approved choices.
-   Legal, tax, privacy and cross-border recruitment obligations require
    qualified jurisdiction-specific review. This document does not
    establish legal compliance.

------------------------------------------------------------------------


## 8.2 Proposed decision register introduced in v0.2.0

| ID | Proposed decision | Status | Approval / validation required |
|---|---|---|---|
| DEC-016 | OpenAPI is the canonical, versioned REST contract and is validated in CI. | Proposed | Approve contract ownership, versioning and compatibility policy. |
| DEC-017 | Generate/validate TypeScript and Kotlin clients from OpenAPI. | Proposed | Select generator/tooling and prove reproducibility. |
| DEC-018 | Organize Rust backend around domain modules with domain/application/infrastructure/HTTP boundaries. | Proposed | Review module ownership and dependency rules. |
| DEC-019 | Use canonical stable IDs and localized labels for controlled taxonomies. | Proposed | Approve taxonomy scope and governance. |
| DEC-020 | Apply explicit privacy-aware cache classes and mutation-driven invalidation. | Proposed | Approve exposure windows and hosting/CDN capabilities. |
| DEC-021 | Start with durable SQLite-backed jobs and transactional outbox; defer external queue infrastructure pending evidence. | Proposed | Validate contention, throughput, leases and recovery through spike/load test. |
| DEC-022 | Require automated web, Rust, contract, integration, E2E, security and container gates in CI. | Proposed | Select CI provider, tools, severity policy and required checks. |
| DEC-023 | Treat technical SEO as an acceptance-tested system requirement for all indexable localized routes. | Proposed | Approve SEO test thresholds, sitemap and canonicalization policy. |

DEC-023 is the formal decision record for the SEO requirements already distributed through PRODUCT, PROJECT and PROOF. It does not replace the detailed requirements in those sections.

# 9. Readiness assessment

**Status: expanded integrated specification draft (v0.2.0); not yet implementation-ready for all features.**

Version 0.2.0 preserves the original product vision, PentaPRO five-pillar structure, requirements, acceptance criteria, risks and open questions. It adds proposed implementation boundaries and verification obligations for API contract governance, generated clients, Rust module boundaries, canonical taxonomy, privacy-aware caching, SQLite-backed jobs/outbox, search, CI/CD, operations and architecture governance. These additions are recommendations awaiting owner approval; they are not proof of implementation or completed validation.

The product vision, platform direction, five-pillar method, primary
privacy rule, six locales and broad service model are sufficiently
established to create the project repository and begin independent
technical spikes.

Implementation of authentication, public profile publication, search,
contact mediation, AI processing, recruitment workflows and production
deployment requires resolution of the blocking questions relevant to
each increment. The initial implementation should not begin with all
capabilities at once.

### Recommended next action

1.  Approve the first increment and resolve OPEN-001 through OPEN-009.
2.  Confirm the candidate profile schema and privacy classification.
3.  Review and approve the architecture decisions for Axum/SQLx, SQLite topology, Next.js i18n and Android authentication.
4.  Review DEC-016 through DEC-023 and explicitly approve, revise or reject each proposal.
5.  Run technical spikes for OpenAPI/client generation, SQLite FTS5/search, SQLite job processing/outbox, Next.js cache invalidation and deployment topology.
6.  Create the DevDir repository and initialize the current PentaPRO active-change structure using the installed `penta-pro` skill.
7.  Split this consolidated draft into the six canonical active-change files and run the PentaPRO specification review before implementation.

**No repository files have been created or modified by this document. No
tests, builds, deployment or production checks have been executed.**

---

# 10. v0.3.0 strategic change set — authoritative amendments

This section records the product-owner direction established after v0.2.0. It is normative for this draft and takes precedence over any conflicting earlier wording in sections 1–9. The earlier material remains in place to preserve the existing requirements, technical analysis, risk register and traceability. Before implementation, the owner must approve this change set and reconcile it into the canonical five-pillar baseline files.

## 10.1 Strategic decisions established by the product owner

| Decision | Status | Normative interpretation |
|---|---|---|
| DevDir is a bilateral professional opportunity network | Confirmed | It is not merely a public CV directory or vacancy board. |
| Relationships continue without an active vacancy or hiring process | Confirmed | Candidates and companies retain value between hiring events. |
| Brazilian technology talent is the initial professional focus, with global reach | Confirmed | International discovery and employer access are core product outcomes. |
| Core platform access is free to candidates and companies | Confirmed | No subscription or pay-per-message model for essential networking. |
| Revenue is based on recruitment and intermediation services | Confirmed | Company-paid sourcing, hunting, selection, coordination and placement/intermediation services are the primary revenue model. |
| Candidate and company services are free where they are core platform/network services | Confirmed | Contracted human recruitment services are paid by the hiring client; candidate-paid services are not the primary model. |
| Platform must reduce networking knowledge and confidence barriers | Confirmed as product intent | Guided prompts, contextual invitations, templates and follow-up support are product requirements to validate. |

## 10.2 Revised product definition and boundaries

**Product category:** free bilateral professional network for Brazilian technology talent, combined with a professional recruitment/intermediation service operation.

**Primary promise to professionals:** be discoverable internationally, build professional relationships without needing to be unemployed, learn how to network respectfully, and control when/how companies may contact you.

**Primary promise to companies:** discover and build relationships with Brazilian technology professionals at no platform access charge; request specialist human recruitment support when hiring expertise or execution is needed.

**Primary promise to recruiters:** use a focused talent network and consent-based contact workflows without paying for each message; engage DevDir's recruitment service operation when additional sourcing or delivery capacity is required.

**Explicit exclusions:**
- No paid subscription required for ordinary professional discovery, company following, interest expression or basic messaging.
- No sale, rental or unrestricted export of candidate personal data.
- No paid ranking, pay-to-be-visible or auction of candidate attention.
- No guarantee of employment, interview, salary, visa, contract or placement.
- No requirement that candidates be unemployed or actively searching to participate.
- No requirement that a company have an open vacancy to maintain a talent relationship.
- DevDir is not initially a full ATS, payroll provider, employer of record or general-purpose social network.

## 10.3 New functional requirements

Status `Confirmed` means the strategic/product direction is owner-confirmed; implementation details remain subject to design and verification. `Proposed` means recommended behavior not yet explicitly approved in all details.

| ID | Requirement | Priority | Status | Traceability |
|---|---|---:|---|---|
| REQ-PROD-023 | The system shall represent DevDir as a bilateral professional network, supporting relationships outside active vacancies and recruitment processes. | Must | Confirmed | AC-021, AC-022 |
| REQ-PROD-024 | The system shall provide essential profile, discovery, company-following, interest-expression and basic networking capabilities free to candidates and companies. | Must | Confirmed | AC-023 |
| REQ-PROD-025 | The system shall not require payment for sending/receiving ordinary contact requests or basic messages. | Must | Confirmed | AC-023 |
| REQ-PROD-026 | The system shall allow candidates to set and revise a structured opportunity posture independently of employment status. | Must | Confirmed | AC-024 |
| REQ-PROD-027 | The system shall allow candidates to define opportunity preferences including role, skills, seniority, work arrangement, geography, language and engagement type. | Must | Proposed | AC-024 |
| REQ-PROD-028 | The system shall allow candidates to follow companies and express interest in them without an active vacancy. | Must | Confirmed | AC-025 |
| REQ-PROD-029 | The system shall support candidate-initiated contact requests to companies/recruiters through approved contextual contact routes. | Must | Confirmed | AC-026 |
| REQ-PROD-030 | The system shall support recruiter/company-initiated contact requests that identify sender, organization, purpose and relevant opportunity context. | Must | Confirmed | AC-027 |
| REQ-PROD-031 | The system shall enforce consent states for contact requests and conversations, including accept, decline, block, report and withdrawal where applicable. | Must | Proposed | AC-027, AC-028 |
| REQ-PROD-032 | The system shall provide guided networking assistance, including contextual prompts, contact templates and follow-up guidance. | Should | Confirmed as intent | AC-029 |
| REQ-PROD-033 | The system shall support company pages and optional talent-community updates for professionals who follow/opt in to a company. | Should | Proposed | AC-030 |
| REQ-PROD-034 | The system shall support candidate-controlled visibility scopes for availability and opportunity preferences (private, verified-recruiter-only, or public coarse indicator). | Must | Proposed | AC-024, AC-031 |
| REQ-PROD-035 | The system shall support anti-spam controls for contact requests and messages, including rate limits, reporting, blocking and moderation. | Must | Confirmed | AC-028, AC-032 |
| REQ-PROD-036 | The system shall provide an internal recruitment engagement workflow covering client brief, qualification, sourcing, candidate authorization, shortlist, interviews, feedback and closure. | Must | Proposed | AC-033 |
| REQ-PROD-037 | The system shall record the commercial service scope and agreed fee basis for each paid recruitment/intermediation engagement. | Must | Proposed | AC-033 |
| REQ-PROD-038 | The system shall support international opportunity attributes including language, time zone, location, work arrangement and candidate-declared work authorization where relevant. | Must | Proposed | AC-034 |
| REQ-PROD-039 | The system shall preserve candidate privacy when presenting profiles to international companies and when sharing candidate data for a specific recruitment engagement. | Must | Confirmed | AC-035 |
| REQ-PROD-040 | The system shall provide candidates with controls to mute, pause or limit unsolicited outreach while retaining their network membership. | Should | Proposed | AC-028, AC-031 |
| REQ-PROD-041 | The system shall distinguish free platform networking from paid, company-contracted recruitment delivery services in UX, terms and commercial communications. | Must | Confirmed | AC-023, AC-033 |
| REQ-PROD-042 | The system shall provide a candidate-facing view of contact requests, active conversations, followed companies and recruitment processes. | Should | Proposed | AC-026, AC-027, AC-030 |

## 10.4 New acceptance criteria

| AC ID | Observable acceptance condition |
|---|---|
| AC-021 | A candidate can remain an active DevDir member while employed and can use company follows, professional discovery and networking without declaring active job search. |
| AC-022 | A company can maintain its DevDir presence, publish approved updates and follow talent relationships when it has no open vacancy. |
| AC-023 | Candidate and company test accounts can complete core discovery, company following, interest expression, contact request and basic messaging flows without payment, subscription or message-credit purchase. |
| AC-024 | Candidate can set, preview, change and withdraw opportunity posture/preferences; API, search and UI expose only the selected visibility scope. |
| AC-025 | Candidate can follow a company and express interest when no vacancy exists; the company receives only the information and notification allowed by the candidate's consent. |
| AC-026 | Candidate can initiate a contact request to a company/recruiter, include a reason/context and choose which profile information is shared; request status is visible to the candidate. |
| AC-027 | Recruiter contact request displays sender identity, organization, purpose and opportunity context; candidate can accept or decline before a conversation is enabled where the approved policy requires consent. |
| AC-028 | Declined, blocked or withdrawn contact cannot be used to continue messaging; abuse reports and rate-limit events are auditable and actionable by authorized moderators. |
| AC-029 | Guided networking assistance provides context-appropriate prompts/templates for at least candidate-to-company and recruiter-to-candidate initiation, with editable content and no automatic sending without user action. |
| AC-030 | Following a company is distinct from joining an optional talent community; user can unfollow/withdraw and company access is limited to authorized, consented information. |
| AC-031 | Availability is never exposed more broadly than the candidate's selected scope; hidden/private availability is absent from public HTML, public API, search facets, caches and sitemaps. |
| AC-032 | Automated abuse tests verify request/message rate limits, block enforcement, report creation, moderation audit and protection against account enumeration. |
| AC-033 | A recruitment engagement cannot progress to candidate data sharing without an auditable client brief, service scope, authorized operator and candidate consent record; closure captures outcome and agreed fee basis. |
| AC-034 | International opportunity/profile views can represent language, time zone, work arrangement, target geography and candidate-declared work authorization without implying legal eligibility verification. |
| AC-035 | Candidate private contact details and non-consented profile fields are not exposed to a client company or overseas recipient before the relevant candidate authorization; access and disclosure are auditable. |
| AC-036 | No UI, API, pricing page or workflow implies that paying increases a candidate's ranking, visibility or access to ordinary networking. |
| AC-037 | Candidate can mute or pause outreach without deleting the profile or losing followed companies and existing relationship history, subject to retention policy. |
| AC-038 | Recruitment service metrics can be computed from recorded pipeline events without exposing one client's confidential candidate information to another client. |

## 10.5 Updated MVP journeys and release boundary

The first network MVP should prioritize the smallest coherent bilateral loop:

1. Candidate creates and publishes a privacy-controlled profile.
2. Candidate sets opportunity posture and preferences.
3. Company creates a basic organization page.
4. Candidate follows a company or expresses interest without a vacancy.
5. Candidate or verified recruiter initiates a contact request.
6. Recipient accepts/declines; consent and anti-abuse rules are enforced.
7. Basic conversation and notifications operate without paid message credits.
8. Candidate can pause/limit outreach and maintain membership while employed.

**MVP exclusions unless explicitly approved:** full ATS functionality, bulk outreach campaigns, automated mass matching, public ratings of recruiters/candidates, complex group chat, video interviewing, payroll/EOR, automated cross-border legal determinations, paid candidate promotion, and advanced third-party ATS integrations.

## 10.6 Revised business model and commercial service catalogue

**Platform policy:** essential platform participation is free for candidates and companies. The platform must not introduce subscription gates or per-message charges for ordinary networking.

**Primary revenue source:** company-contracted human recruitment and intermediation services. Candidate-facing career resources that are part of the network remain free. The following services are proposed as billable company engagements, subject to contract and commercial validation:

- Recruitment end-to-end: role intake, calibration, sourcing, screening, shortlist, interview coordination and closing support.
- Talent sourcing / hunting: market mapping and consent-based candidate outreach.
- Specialist recruitment: hard-to-fill technology roles such as Rust, cybersecurity, cloud, data and AI.
- International recruitment support: sourcing Brazilian talent for foreign employers, with explicit scope for language, time-zone and process coordination.
- Recruitment process support: interview scheduling, candidate communication and feedback coordination.
- Talent mapping: agreed research deliverables for a defined role/market, without selling personal data or unauthorized candidate lists.

Commercial terms, fee model (success fee, fixed project fee, retained search or hybrid), replacement/refund terms, exclusivity, client ownership, candidate ownership, cross-border contracting, taxes and service-level commitments remain **Pending** and require legal/accounting review and market validation. Do not encode a specific price or fee percentage as a product requirement until approved.

## 10.7 Five-pillar impact and required traceability

| PentaPRO pillar | Required update |
|---|---|
| PRODUCT | Replace directory-only framing with bilateral network; add candidate/company relationship journeys, free-networking policy, global talent positioning, recruitment service model, consent and anti-spam requirements. |
| PROJECT | Add domain boundaries for relationships, contact requests, messaging, company follows, availability/preferences, recruitment engagements and audit; update API/data model and OpenAPI contracts. |
| PRODUCTION | Add operational controls for messaging abuse, notification delivery, moderation queues, recruitment-service workflow, data retention, international access and incident handling. |
| PROOF | Add AC-021–AC-038, consent/privacy/abuse tests, bilateral journey E2E tests, free-access regression tests and recruitment engagement evidence. |
| PROCESS | Assign owners for network safety, recruitment operations, candidate consent, service contracts, client qualification and international recruitment review; add gates for commercial and privacy approval. |

No requirement is implementation-ready until it has an owner, status, linked decision/contract, acceptance criteria, verification check, dependencies and evidence location.

## 10.8 Proposed architecture impact

Retain the existing proposed modular-monolith direction; do not introduce microservices solely for networking or messaging. Add/clarify the following domain modules:

- `relationships`: follows, connections, interest expressions and relationship state.
- `contact_requests`: contextual contact requests, consent state, decline/withdraw/block.
- `messaging`: conversations, messages, attachments policy, delivery/read state and abuse controls.
- `availability`: candidate opportunity posture, preferences and visibility scope.
- `companies`: organization pages, verified recruiter membership and talent-community opt-ins.
- `recruitment_engagements`: client briefs, role calibration, sourcing, shortlist, interview coordination, feedback and commercial closure.
- `trust_safety`: rate limits, reports, blocks, moderation and audit.
- `notifications`: in-app/email/push delivery via durable jobs/outbox.

Keep private candidate data separate from public profile projections and from client-specific recruitment disclosure. A client engagement must not grant blanket access to a candidate's private profile. Contact and message access must be authorized per participant and conversation. Apply retention and deletion policies to message content, recruitment records and consent evidence separately.

## 10.9 New decision register

| ID | Decision | Status | Notes / approval boundary |
|---|---|---|---|
| DEC-024 | DevDir is a bilateral professional opportunity network, not a directory-only product. | Confirmed | Owner direction; baseline wording must be reconciled. |
| DEC-025 | Essential discovery, networking, company following, interest expression and basic communication remain free to candidates and companies. | Confirmed | No subscription or per-message monetization for these capabilities. |
| DEC-026 | Primary revenue is company-contracted recruitment, sourcing/hunting, selection and intermediation services. | Confirmed | Specific fee structure and contracts remain pending. |
| DEC-027 | The network is useful independently of active vacancies and candidate unemployment. | Confirmed | Candidate and company retention principle. |
| DEC-028 | Brazilian technology professionals with global opportunity access are the core positioning. | Confirmed | International service/legal execution remains subject to country review. |
| DEC-029 | Contact initiation is bilateral and governed by contextual consent and anti-abuse controls. | Confirmed in principle | Exact contact policy, limits and verification levels require detailed design. |
| DEC-030 | Guided networking assistance is part of the free product experience. | Confirmed in principle | Validate which prompts, templates and coaching flows are in MVP. |
| DEC-031 | Company talent communities and updates are supported as an opt-in relationship surface. | Proposed | Define company privileges and candidate consent. |
| DEC-032 | Core MVP messaging is implemented in the existing modular monolith with durable notification jobs; no separate messaging microservice initially. | Proposed | Validate SQLite write contention, message volume and operational recovery. |
| DEC-033 | DevDir's recruitment-service operation uses an internal engagement pipeline with explicit client scope and candidate consent before data disclosure. | Proposed | Define service workflow and commercial/legal documents. |
| DEC-034 | Candidate availability is private by default, with explicit candidate-selected sharing scopes. | Proposed | Approve final visibility choices and recruiter verification policy. |

## 10.10 Updated open decisions and validation questions

The following questions remain open and must not be silently inferred:

- **OPEN-019 — Recruiter identity verification:** what evidence is required to verify independent recruiters, agencies and company representatives?
- **OPEN-020 — Contact policy:** can a verified recruiter send a first message directly, or must every first contact be an accepted request? Are exceptions allowed for candidate-initiated opt-in?
- **OPEN-021 — Messaging limits:** what initial request/message quotas, cooldowns and trust-based increases prevent spam without suppressing legitimate networking?
- **OPEN-022 — Candidate visibility:** which exact availability scopes are offered, and what is the default for newly registered candidates?
- **OPEN-023 — Company talent community:** what content, notifications, member visibility and contact privileges are permitted?
- **OPEN-024 — Recruitment service fee model:** success fee, retained search, fixed project, staged fee or hybrid? What guarantees/replacement terms apply?
- **OPEN-025 — Service geography:** which foreign markets are targeted first, and which countries require local legal/contracting partners?
- **OPEN-026 — Employment/contractor model:** does DevDir only introduce parties, provide recruitment services, or also contract/manage professionals for outsourcing? This distinction changes legal and operational obligations.
- **OPEN-027 — Candidate data disclosure:** which data fields may be shared at each stage of a recruitment engagement, and what consent evidence is required?
- **OPEN-028 — Free service boundaries:** which candidate career resources and company self-service tools are included at launch, and what fair-use limits are acceptable?
- **OPEN-029 — Messaging retention:** retention period, deletion behavior, export, legal hold and backup expiry for conversation content.
- **OPEN-030 — Initial MVP channel:** which networking capabilities must ship on web first, and which require Android parity at launch?
- **OPEN-031 — International profile content:** which profile fields are translated, machine-assisted or authored by the candidate, and how is translation accuracy represented?

Earlier OPEN-001–OPEN-018 remain relevant where they do not conflict with this change set. Any overlap should be consolidated during the canonical artifact split, preserving IDs or recording explicit supersession rather than silently renumbering.

## 10.11 New risks

| ID | Risk | Required mitigation / proof |
|---|---|---|
| RISK-019 | Free messaging attracts spam, scraping or harassment. | Verified recruiter identity, contact requests, rate limits, block/report, moderation and abuse monitoring. |
| RISK-020 | A bilateral network launches without enough density on both sides. | Start with a narrow professional segment and anchor employers; measure active relationships, not registrations alone. |
| RISK-021 | Candidates interpret availability controls as a job-search signal visible to current employers. | Private-by-default availability, precise visibility explanations and leak tests. |
| RISK-022 | Companies expect free platform access to include unlimited recruitment labor. | Clearly distinguish free self-service networking from contracted human recruitment delivery. |
| RISK-023 | Recruitment service revenue is concentrated in a few clients or placements. | Diversify clients, service types and specialist niches; monitor pipeline and cash conversion. |
| RISK-024 | Cross-border recruitment creates employment, privacy, tax or immigration exposure. | Country-by-country legal review; do not claim legal eligibility or provide unqualified advice. |
| RISK-025 | Candidate data is shared with a client without valid, scoped authorization. | Explicit consent per engagement/stage, access audit, least privilege and disclosure tests. |
| RISK-026 | Messaging volume overwhelms SQLite write capacity or creates notification backlogs. | Load test, bounded jobs, transactional outbox, observability and scale-out trigger before infrastructure change. |
| RISK-027 | Human recruitment operations do not scale with demand. | Standardized intake, sourcing playbooks, recruiter workload metrics, quality review and capacity planning. |

## 10.12 Product and business validation metrics

Do not optimize for registrations alone. Establish baselines and cohort metrics for:

- Profile completion and candidate profile freshness.
- Share of candidates with explicit opportunity posture and preferences.
- Active candidates who are employed or not actively looking.
- Company follows and candidate-initiated expressions of interest.
- Contact-request acceptance, decline, response and abuse rates.
- Meaningful conversations per active professional/company cohort.
- Median time to first meaningful response.
- Candidate and company 30/90/180-day retention.
- Recruiter repeat usage and number of active talent relationships per recruiter.
- Recruitment-service lead-to-qualified-brief, brief-to-shortlist, shortlist-to-interview and interview-to-hire conversion.
- Time-to-shortlist and time-to-fill where measurable.
- Client repeat rate, revenue per engagement, gross margin and recruiter capacity utilization.
- International profile views, qualified international contacts and cross-border engagement outcomes.
- Privacy incidents, unauthorized disclosures, spam reports and moderation response time.

All metrics must be defined with denominator, event semantics, cohort window and privacy constraints before being used as performance targets.

## 10.13 Readiness and approval status

**Status: v0.4.0 expanded strategic and service-catalogue specification draft — not yet approved as the implementation baseline.** The product-owner's strategic direction is recorded as Confirmed. Detailed contact policy, privacy implementation, commercial contracts, service fees, international jurisdictions, exact MVP scope and technical decisions remain Proposed or Pending.

Before implementation of the bilateral network MVP:

1. Approve this v0.3.0 change set and resolve its blocking OPEN items.
2. Decide the first target professional segment and initial anchor-company acquisition strategy.
3. Approve candidate availability visibility and first-contact consent policy.
4. Approve the free-service boundary and recruitment service catalogue.
5. Obtain legal/privacy review for LGPD, recruiter identity, candidate disclosure, recruitment intermediation and initial cross-border target markets.
6. Validate the messaging/notification design against SQLite concurrency and recovery constraints.
7. Split this consolidated specification into the six canonical PentaPRO change files and run a cross-pillar traceability review.
8. Do not mark requirements Done or checks Passed until implementation evidence tied to a specific revision exists.


# 11. v0.4.0 service catalogue and competitive capability expansion

This amendment incorporates the service categories and capability inventory identified in the comparative review of the 31 reference platforms supplied by the product owner. It expands the service catalogue without changing the confirmed strategic boundary: essential network participation remains free; revenue is earned from company-contracted human recruitment and intermediation work. Competitor capability observations are market references, not proof that every feature is available in every plan or jurisdiction.

## 11.1 Competitive landscape and capability groups

| Competitive group | Reference platforms supplied | Capabilities to study |
|---|---|---|
| Recruitment systems and R&S | Gupy, GeekHunter, Trampos, Vagas.com, InfoJobs | ATS, pipeline, screening, assessments, recruiter collaboration and reporting. |
| Job boards and discovery | Indeed, Get on Board, ProgramaThor, Remote OK, Wellfound, Vagas.com, InfoJobs | Vacancy publishing, search, alerts, company discovery and candidate applications. |
| Specialist technology talent | Andela, Arc, Coodesh, GeekHunter, Lemon.io, Revelo, Toptal, Turing | Technical screening, talent curation, sourcing, international matching and managed recruitment. |
| Freelance/project marketplaces | 99Freelas, Upwork, Workana | Project briefs, proposals, freelancer discovery, contracts, milestones and payment mediation. |
| Professional networks and reputation | LinkedIn, Glassdoor, Nerdin | Professional profiles, networking, company information, salary insights, employer reputation and career content. |
| Communities and specialist directories | Backend Brasil, FrontendBR, ANETI, Looker Brasil, APInfo | Niche communities, specialist directories, events, learning, professional visibility and job sharing. |
| Remote-company directories and aggregators | Aworkado, GitHub Vagas Brasil, RemoteOnly | Remote vacancy aggregation, employer directories and community-curated listings. |

The DevDir should borrow proven capabilities selectively rather than replicate every category. Its strategic combination is: Brazilian technology talent directory + bilateral relationships + free essential networking + specialist recruitment services + international discovery.

## 11.2 Service taxonomy: human-operated services outside the platform

These services are delivered by DevDir staff, contracted recruiters, specialist partners or qualified advisers. They are not merely software features. Every engagement requires a defined scope, responsible party, commercial terms, candidate-consent rules and evidence of delivery.

| ID | Service | Buyer / beneficiary | Scope and deliverable | Initial status |
|---|---|---|---|---|
| SVC-H-001 | Recruitment end-to-end | Hiring company | Intake, role calibration, sourcing, screening, shortlist, interview coordination, offer support and closure. | Proposed; core revenue candidate |
| SVC-H-002 | Talent sourcing / hunting | Company or recruitment agency | Market mapping, candidate identification and individualized, contextual outreach; deliverable may be an agreed shortlist. | Proposed; first pilot candidate |
| SVC-H-003 | Specialist technical recruitment | Hiring company | Recruitment for difficult or niche roles such as Rust, cybersecurity, cloud, data, AI and platform engineering. | Proposed; differentiating niche |
| SVC-H-004 | Candidate pre-screening | Hiring company | Structured validation of experience, motivation, language, availability and role fit. | Proposed; component of SVC-H-001 |
| SVC-H-005 | Technical assessment coordination | Hiring company | Selection and administration of approved technical tests or independent assessors; communicate scope and limitations. | Proposed; partner-dependent |
| SVC-H-006 | Preliminary interviews | Hiring company | Structured recruiter interview and evidence-based summary. | Proposed; component of recruitment |
| SVC-H-007 | Talent mapping / market intelligence | Company | Aggregate market map, skill availability and role-specific research; no unauthorized sale or export of personal data. | Proposed |
| SVC-H-008 | International recruitment support | Foreign or Brazilian company | Sourcing Brazilian professionals, coordinating language/time-zone expectations and recruitment stages. | Proposed; jurisdiction gated |
| SVC-H-009 | Recruitment process support / RPO-lite | Company | Temporary operational support for candidate communication, scheduling, feedback and pipeline coordination. | Proposed; later capacity |
| SVC-H-010 | Career guidance | Professional | Optional human guidance for profile, CV, portfolio, interview and negotiation preparation. | Deferred as paid service; core self-service remains free |
| SVC-H-011 | Employer/recruiter consulting | Company | Role definition, scorecards, seniority calibration, compensation research and process design. | Proposed |
| SVC-H-012 | Outsourcing / staff augmentation | Company | Team formation or professional allocation under a separately reviewed operating and legal model. | Deferred; high legal/operational complexity |
| SVC-H-013 | Post-placement follow-up | Company and professional | Contractually scoped check-ins, satisfaction and replacement/guarantee workflow. | Proposed component of SVC-H-001 |

No service may imply guaranteed employment, interview, visa, compensation, hiring outcome or legal eligibility. Technical, behavioral and language assessments must identify their method, evaluator, date and limitations. DevDir must distinguish candidate-declared facts from independently verified evidence and recruiter judgment.

## 11.3 Platform capability catalogue: company and recruiter side

The following are product capabilities, not human-operated services. The core self-service network capabilities are free under the current business decision. A feature may have fair-use and safety limits, but not a paywall for ordinary networking.

| ID | Capability | Description | Release guidance |
|---|---|---|---|
| CAP-C-001 | Company account and organization profile | Organization identity, description, sector, technologies, location, work model, culture and links. | MVP |
| CAP-C-002 | Recruiter membership and verification | Link recruiter to organization; show verification scope and status. | MVP safety baseline |
| CAP-C-003 | Public careers page | Indexable company page presenting employer and open opportunities. | Increment 2 |
| CAP-C-004 | Vacancy publishing and management | Create, edit, pause, close and update structured vacancies. | Increment 2; simple launch version may be MVP if validated |
| CAP-C-005 | Structured vacancy fields | Compensation range, contract type, work model, location, time zone, language, responsibilities, required/desirable skills and stages. | MVP for any published vacancy |
| CAP-C-006 | Talent discovery and advanced filters | Search by role, skills, seniority, language, location, work preference and candidate-authorized availability. | MVP basic; advanced filters iteratively |
| CAP-C-007 | Saved professionals and private lists | Save profiles, organize talent pools and add access-controlled internal notes. | Increment 2 |
| CAP-C-008 | Candidate recommendations / matching | Explainable suggestions based on explicit vacancy and profile attributes. | Later; do not block MVP |
| CAP-C-009 | Basic candidate pipeline | Track contact, response, screening and shortlist states for internal recruitment engagements. | Increment 2 |
| CAP-C-010 | Full ATS workflow | Multi-stage hiring pipeline, team collaboration, evaluation forms and analytics. | Deferred; avoid full ATS scope initially |
| CAP-C-011 | Candidate contact and messaging | Contextual requests, acceptance/decline, basic messaging and abuse controls. | MVP |
| CAP-C-012 | Interview scheduling | Coordinate availability and interview invitations. | Increment 2 |
| CAP-C-013 | Assessment management | Assign approved tests, record completion and results with clear provenance. | Later / partner-dependent |
| CAP-C-014 | Recruitment analytics | Views, application funnel, response times, shortlist/interview/hire conversion and service metrics. | Increment 2 for internal service ops |
| CAP-C-015 | Multi-recruiter workspace | Roles and permissions for company recruiting teams. | Increment 2 |
| CAP-C-016 | External ATS integration | Export/import candidate or vacancy status using documented contracts and consent. | Later |
| CAP-C-017 | Recruitment engagement request | Request sourcing, hunting, specialist recruitment or end-to-end delivery. | MVP business intake |
| CAP-C-018 | Talent community / company following | Follow employer and opt in to relevant updates without an open vacancy. | MVP foundation |
| CAP-C-019 | Offer and hiring outcome record | Record offer, acceptance, closure and follow-up for a scoped engagement. | Increment 2 |
| CAP-C-020 | Sponsored vacancies / paid visibility | Paid exposure of vacancies. | Not part of current strategy; reconsider only by explicit owner decision, never candidate pay-to-rank |

## 11.4 Platform capability catalogue: professional side

| ID | Capability | Description | Release guidance |
|---|---|---|---|
| CAP-P-001 | Account and professional profile | Structured identity, role, seniority, experience, skills, languages and location controls. | MVP |
| CAP-P-002 | Public profile and online CV | Shareable, indexable profile with candidate-controlled public fields. | MVP |
| CAP-P-003 | Portfolio and project evidence | Links and descriptions for work samples, case studies and projects. | MVP basic |
| CAP-P-004 | External profile links | GitHub, GitLab, LinkedIn, personal site and portfolio links. | MVP |
| CAP-P-005 | Skills and technology taxonomy | Structured skills, role families, proficiency claims and aliases. | MVP |
| CAP-P-006 | Seniority and experience history | Candidate-declared levels, roles and employment/project history. | MVP |
| CAP-P-007 | Availability posture | Not looking, open to conversation, evaluating opportunities, actively looking, project-available or temporarily unavailable. | MVP; private by default |
| CAP-P-008 | Opportunity preferences | Role, contract type, salary expectation, work model, geography, time zone, language and start horizon. | MVP; private fields |
| CAP-P-009 | Vacancy search and applications | Search vacancies and submit applications with controlled profile disclosure. | Increment 2 |
| CAP-P-010 | Vacancy recommendations and alerts | Opt-in matching and notification preferences. | Increment 2 |
| CAP-P-011 | Contact and conversation inbox | Requests, accepted conversations, recruiter identity and user controls. | MVP |
| CAP-P-012 | Company follows and interest expression | Follow employers and express interest even without a current vacancy. | MVP |
| CAP-P-013 | Application/process tracking | Candidate view of active recruitment stages and agreed status updates. | Increment 2 |
| CAP-P-014 | Career self-service resources | Free CV/profile guidance, portfolio preparation, interview practice and negotiation material. | Increment 2; basic guides may launch earlier |
| CAP-P-015 | AI career assistant | Drafting and preparation aid with user review; must not fabricate experience or auto-send. | Later, controlled |
| CAP-P-016 | Professional community and events | Topic communities, technical events, Q&A and learning resources. | Later; validate demand and moderation cost |
| CAP-P-017 | Skills assessments and certifications | Candidate-controlled evidence of assessments/certifications with issuer and date. | Later / partner-dependent |
| CAP-P-018 | Employer information and salary insights | Company reviews and compensation information with moderation and provenance. | Later; legal/moderation review |
| CAP-P-019 | Recommendations and endorsements | Professional recommendations with anti-fraud and consent controls. | Later |
| CAP-P-020 | Career continuity while employed | Retain profile, relationships, learning and opportunity preferences without active job-search status. | Core principle; MVP |
| CAP-P-021 | Guided networking | Editable templates, etiquette guides, contextual prompts and follow-up suggestions. | MVP basic |
| CAP-P-022 | Profile freshness reminders | Voluntary prompts to review skills, links and preferences. | Increment 2 |

## 11.5 Candidate and company value outside a vacancy

A relationship is a first-class product concept. The product shall support: company following; candidate opt-in to talent communities; technical events and employer updates; candidate-initiated interest; recruiter contact requests with context; saved talent pools; profile updates; and future opportunity discovery. The product must not require a job application to create a relationship and must not infer that an employed candidate is actively seeking work.

## 11.6 Functional requirements added in v0.4.0

| ID | Requirement | Priority | Status | Acceptance / proof |
|---|---|---:|---|---|
| REQ-PROD-043 | The system shall maintain a structured service catalogue distinguishing free platform capabilities from company-contracted human services. | Must | Proposed | AC-039 |
| REQ-PROD-044 | The system shall allow a company to submit a recruitment-service request with role, seniority, skills, location, work model, language, timeline and engagement scope. | Must | Proposed | AC-040 |
| REQ-PROD-045 | Authorized DevDir operators shall manage recruitment engagements through qualification, brief approval, sourcing, candidate consent, screening, shortlist, interviews, offer and closure. | Must | Proposed | AC-041 |
| REQ-PROD-046 | The system shall record the provenance of candidate information as candidate-declared, link-derived, document-reviewed or independently assessed. | Must | Proposed | AC-042 |
| REQ-PROD-047 | The system shall record explicit candidate authorization before sharing non-public profile data with a named client for a stated role/purpose. | Must | Confirmed in principle | AC-043 |
| REQ-PROD-048 | Company vacancy records shall support structured compensation, contract, location, time-zone, language, work-model, skills and process fields. | Should | Proposed | AC-044 |
| REQ-PROD-049 | The system shall allow company and recruiter users to save professionals into access-controlled lists with private notes. | Should | Proposed | AC-045 |
| REQ-PROD-050 | The system shall provide basic recruitment-service funnel and operational metrics while enforcing client-data isolation. | Should | Proposed | AC-046 |
| REQ-PROD-051 | The system shall provide a free professional resource area for networking, profile, CV, portfolio and interview preparation. | Should | Confirmed as strategic intent | AC-047 |
| REQ-PROD-052 | The system shall support candidate-controlled links to GitHub, GitLab, LinkedIn, portfolio and personal websites without implying endorsement or verification. | Must | Proposed | AC-048 |
| REQ-PROD-053 | The system shall support vacancy search and candidate applications as a distinct workflow from relationship/networking. | Should | Proposed | AC-049 |
| REQ-PROD-054 | The system shall allow a professional to follow companies and maintain that relationship after a vacancy closes or a hiring process ends. | Must | Confirmed | AC-050 |
| REQ-PROD-055 | The system shall support explicit source/provenance labels for assessments, certifications and recommendations before presenting them as verified evidence. | Should | Proposed | AC-051 |

## 11.7 New acceptance criteria

| ID | Observable acceptance condition |
|---|---|
| AC-039 | Public product/pricing copy and authenticated workflows distinguish free platform access from separately scoped paid recruitment delivery; no core network feature is hidden behind payment. |
| AC-040 | A company can submit a complete service request; required fields and validation are visible; the request receives a trackable status and assigned owner. |
| AC-041 | An authorized operator can move an engagement through defined states; each transition records actor, timestamp, reason and required evidence; unauthorized roles cannot alter commercial or candidate-consent states. |
| AC-042 | A recruiter-facing shortlist labels each material claim with its source/provenance and does not describe an unverified claim as independently verified. |
| AC-043 | A candidate's private data is not disclosed to a named client until the candidate has authorized that client, role/purpose and disclosure scope; withdrawal prevents future access where legally and technically applicable. |
| AC-044 | Vacancy details expose structured work and compensation conditions; unknown values are explicitly marked rather than silently omitted where required by policy. |
| AC-045 | A recruiter can create a private list and notes; another company or tenant cannot access them; candidate-facing data is not altered by internal notes. |
| AC-046 | Service funnel metrics reconcile with engagement events and cannot reveal another client's candidate data or confidential notes. |
| AC-047 | Candidate resources are accessible without subscription or message credits; AI-generated suggestions remain editable and are never sent without explicit user action. |
| AC-048 | External links are validated for safe URL schemes and displayed as candidate-provided links; no automated claim of ownership or endorsement is made. |
| AC-049 | Vacancy application state is distinct from contact-request and relationship state; a candidate can network without applying and apply without accepting unrelated networking. |
| AC-050 | Following a company and its relationship history persist after a vacancy closes, subject to user withdrawal and retention policy. |
| AC-051 | A badge or label such as assessed, certified or recommended includes issuer/source, date and verification scope; unverified self-claims are not represented as verified. |

## 11.8 Project-pillar impact

Extend the proposed modular monolith with bounded contexts or modules: `service_catalogue`, `service_requests`, `recruitment_engagements`, `candidate_evidence`, `saved_talent_lists`, `vacancies`, `applications`, `career_resources` and `company_updates`. These are logical boundaries, not a mandate for separate deployable services.

Core data entities to model or extend: ServiceOffering, ServiceRequest, RecruitmentEngagement, RoleBrief, CandidateConsent, CandidateEvidence, Shortlist, InterviewEvent, OfferOutcome, CompanyFollow, TalentCommunityMembership, Vacancy, Application, SavedTalentList and RecruiterNote. Each entity requires ownership, retention, authorization and audit rules. Candidate private fields, public profile projections, per-client recruitment disclosures and internal recruiter notes must remain separate data-access domains.

The API contract should expose explicit resource boundaries and state transitions. Do not implement generic unrestricted profile export. Candidate disclosure should use scoped, auditable endpoints and time-bound authorization where appropriate. Search indexes must contain only fields permitted by the candidate's current visibility settings.

## 11.9 Production-pillar impact

Operations must cover service request intake and assignment; recruiter workload and capacity; SLA/response tracking; candidate-consent evidence; client tenant isolation; assessment provider failures; vacancy moderation; suspicious recruiter/company behavior; candidate complaints; message and notification backlogs; and post-placement follow-up. Runbooks must define pause/withdrawal handling, data correction, deletion requests, client offboarding, recruiter departure, incident notification and evidence preservation.

Cross-border engagements require a country-specific launch checklist covering contracting entity, privacy roles, transfer mechanism, tax/accounting review, employment classification boundaries, work authorization representations and local partner needs. DevDir must not make legal determinations based only on profile fields.

## 11.10 Proof-pillar impact

Add test suites for: free-access invariants; service catalogue disclosure; recruitment engagement state machine; client/tenant isolation; candidate consent before disclosure; provenance labels; private recruiter notes; vacancy/application lifecycle; relationship persistence after vacancy closure; external-link safety; assessment provenance; moderation and reporting; and operational capacity. Test both successful and denied access paths. Every release claim must link to revision-specific test evidence; no competitor capability observation counts as proof that DevDir implements it.

## 11.11 Process-pillar impact and responsibility boundaries

| Activity | Accountable role | Required control |
|---|---|---|
| Product/service catalogue ownership | Product owner | Approves free/paid boundary and scope changes. |
| Client qualification and role brief | Recruitment lead | Confirms need, budget, role criteria and service scope. |
| Candidate sourcing and outreach | Assigned recruiter | Contextual outreach, identity disclosure and contact policy. |
| Candidate consent and disclosure | Recruitment lead / privacy owner | Evidence tied to named client, role and purpose. |
| Technical assessment | Qualified assessor | Method, evaluator, date and limitations recorded. |
| Shortlist quality | Recruitment lead | Provenance and job-related rationale; no fabricated claims. |
| Commercial proposal and contract | Authorized business owner | Approved fee basis, guarantee, scope and jurisdiction. |
| Platform safety and moderation | Trust & Safety owner | Reports, blocks, escalation and audit. |
| International engagement approval | Business owner with legal/privacy advice | Country gate before service delivery. |
| Service performance review | Operations owner | Funnel, quality, capacity, margin and client feedback. |

Recruiters may not override candidate privacy settings, fabricate evidence, promise employment outcomes or share candidate information beyond the authorized engagement. Sales staff may not promise features or service levels not approved in the current catalogue and contract.

## 11.12 Prioritization rules

**MVP / launch foundation:** public professional profile; skills and seniority taxonomy; profile links/portfolio; privacy controls; company profile; recruiter identity and verification baseline; availability posture private by default; company following; interest expression; contextual contact requests; basic messaging; guided networking templates; abuse reporting/blocking/rate limits; service request intake; internal manual recruitment engagement tracking; consent evidence; multilingual public pages and SEO foundation.

**Early post-launch:** vacancy publishing and search; applications; saved talent lists; recruiter notes; candidate process status; interview scheduling; basic operational analytics; career resource library; profile freshness reminders; company updates/talent community.

**Later / evidence-gated:** explainable matching, advanced ATS, external ATS integrations, AI career assistant, technical assessments and certifications, community forums/events, employer reviews and salary insights, endorsements, Android feature expansion, outsourcing/staff augmentation.

A feature moves forward only when a validated user problem, measurable outcome, operational owner, privacy/security review and proof plan exist. Competitor parity alone is not sufficient justification.

## 11.13 Readiness status for v0.4.0

The expanded catalogue is a planning baseline, not a commitment to ship every item. Strategic direction and free-network boundary remain confirmed. Specific feature details, release increments, service contracts, pricing, SLAs, assessment partners, legal roles, country coverage and data retention remain Proposed or Pending. The product owner must approve scope before implementation. The five pillars remain authoritative; this amendment does not create a sixth pillar.
