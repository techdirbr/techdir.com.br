# Lessons learned

The main session/orchestrator maintains this project record. Factory agents return candidates and evidence; they do not write here. Write every persisted lesson entry in English, including its title and all fields, even when project specifications or conversations use another language. Translate and summarize relevant observations into English; retain technical identifiers and source quotes only when needed, with an English explanation. This applies to the project's lessons record in `docs/` or its approved equivalent and keeps lessons reusable for improving the PentaPRO skills. Keep proposed prevention separate from validated results. Lessons added after publication may remain local until the next authorized commit.

## LL-001 — Empty planned crates violate the evolutionary-tree rule

- ID and date: LL-001, 2026-12-15
- Source role and task: Orchestrator self-audit during monorepo bootstrap (candidate raised by the independent `factory-spec` review).
- Project, environment and snapshot: TechDir monorepo bootstrap, local working tree before commit `022f3b8`.
- Trigger and observation: 60 empty planned-crate directories (one per crate name in the architecture taxonomy) were generated with README files, directly violating the bootstrap rule "Não criar dezenas de crates vazios" — the tree is an evolutionary reference, not a creation checklist.
- Evidence reference and gaps: `docs/development/monorepo-bootstrap.md` ("Self-audit correction"). No code existed, so no build/test evidence applies.
- Cause and confidence (confirmed or hypothesis): Confirmed — the generation step reproduced the target tree literally instead of applying the boundary/consumer rule from section 4.1 of the architecture bootstrap.
- Correction and observed result: All 60 empty directories were removed; each crate group keeps one README roadmap plus its `AGENTS.md`. Structure validation still passes.
- Proposed prevention and applicability limits: Before generating folders from a target taxonomy, check the source document for creation rules (consumer/test/boundary) and record planned-but-not-created items as a roadmap, not directories. Applies to any greenfield monorepo bootstrap.
- Status: validated in context
- Next verification or supersession reference: Revisit when the first real crate is created (TASK-003 Stage B / TASK-020).

## Entry format

- ID and date:
- Source role and task:
- Project, environment and snapshot:
- Trigger and observation:
- Evidence reference and gaps:
- Cause and confidence (confirmed or hypothesis):
- Correction and observed result:
- Proposed prevention and applicability limits:
- Status: proposed / in test / validated in context / superseded / discarded
- Next verification or supersession reference:
