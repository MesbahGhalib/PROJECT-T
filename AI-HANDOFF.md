# AI Handoff (Read First)

Read these two files only to resume with minimum token cost:

1. PHASE-SIGNOFF-LOG.md
2. IMPLEMENTATION-README.md

Optional deep context:

- AUTOMATION-A0-DESIGN.md

## Current Project State (2026-07-09)

Completed:

- Waterfall W0-W7: PASS (codebase scope)
- Track A (automation foundation): implemented and verified
- Automation modules, migration, tests, docs, and UI status messaging are in place

Remaining (next execution target):

- Track B phases are complete (B1-B7 PASS)
- Next: program-level release/readiness review and blocker closure

## Do Next (Strict Order)

1. Start B1 auth design and schema mapping
2. Implement auth guards and protected app routes
3. Add tests for auth route protection
4. Update PHASE-SIGNOFF-LOG.md B1 section to PASS/FAIL with evidence

Updated next steps:

1. Review unresolved deployment/application blockers in BLOCKERS.md
2. Confirm external environment readiness and operations evidence
3. Keep security and retention guardrails unchanged unless requirements change
4. Use PHASE-SIGNOFF-LOG.md + WORKLOG.md as source of truth for continuation

## Rules For Any AI Session

1. Do not start a new phase before previous phase sign-off.
2. Keep changes minimal and focused.
3. Update PHASE-SIGNOFF-LOG.md after each completed milestone.
4. Keep this file short; no long history here.
5. If blocked, write blocker and exact next action.

## Fast Resume Prompt

Use this prompt when a new AI starts:

"Read AI-HANDOFF.md and PHASE-SIGNOFF-LOG.md first. Continue from the first non-PASS phase using IMPLEMENTATION-README.md rules. Keep diffs minimal, run required tests, and update sign-off evidence."
