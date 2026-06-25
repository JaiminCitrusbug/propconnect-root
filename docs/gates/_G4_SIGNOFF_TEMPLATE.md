# G4 Handoff Sign-Off

The gate between handoff and development. **No feature task may start until this is recorded Approved by both leads.** Copy this to `docs/gates/G4_SIGNOFF.md` at the end of the handoff phase and fill it.

- **Project:** <name>
- **Date:**
- **Decision:** Pending | Approved | Conditional | Rejected
- **Tech Lead:** <name> — <Approved/Conditional/Rejected>
- **QA Lead:** <name> — <Approved/Conditional/Rejected>

## Readiness checklist (all must be true to Approve)

- [ ] Tickets QA'd — no open Blocker findings (`docs/traceability/TICKET_QA_REPORT.md`).
- [ ] Data model clear; `DATABASE_SCHEMA.dbml` present and canonical.
- [ ] Gherkin suite generated and tagged (`features/`), every ticket covered.
- [ ] Approved design placed (React + Tailwind theme + screens) and imported; shared components built once.
- [ ] BE + FE repos scaffolded to the architecture standards; `make setup` clean.
- [ ] CI workflows + PR template wired into both repos.
- [ ] `DESIGN_HANDOFF_MANIFEST.md` (G3 convergence record) exists.
- [ ] Coverage matrix initialised.

## Conditions (if Conditional)

<list the specific edits required before build, and who owns each>

## Notes / deferrals to confirm

<any scope deferrals the leads are accepting into later tickets>

---

**Rule:** the AI never sets this to Approved. Only the named human leads do. The per-task build prompt must check that this file exists and reads **Approved** (or Conditional with the listed conditions met) before writing any feature code; otherwise it STOPS.
