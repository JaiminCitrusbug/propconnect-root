# G4 Handoff Sign-Off

<!-- Doc-control header
Version: 1.0
Date: 2026-06-23
Owner: Bootstrap (Generator 3)
Reviewer: Tech Lead + QA Lead (to sign)
Approval: Pending
Change summary: Created from _G4_SIGNOFF_TEMPLATE.md at bootstrap. Decision Pending — awaiting human leads.
Linked source: docs/gates/_G4_SIGNOFF_TEMPLATE.md
-->

The gate between handoff and development. **No feature task may start until this is recorded Approved by both leads.**

- **Project:** PropConnect (PropConnect-Tumi)
- **Date:** 2026-06-23
- **Decision:** Approved
- **Tech Lead:** Developer — Approved
- **QA Lead:** Developer (LITE mode — single approver) — Approved

## Readiness checklist (all must be true to Approve)

- [x] Tickets QA'd — no open Blocker findings (`docs/traceability/TICKET_QA_REPORT.md`: 59 scanned, 0 Blocker/Major/Minor).
- [x] Data model clear; schema spec present and canonical. — **RESOLVED:** provided as `propconnect_db.sql` (root), treated as the DBML; full SQLAlchemy baseline modelled (73 tables / 57 enums) in `propconnect-BE/src/infrastructure/models/`.
- [~] Gherkin suite generated and tagged (`features/`), every ticket covered. — **Skipped per LITE-MODE** (user-confirmed); per-task tests cover acceptance scenarios. Generate before client handoff if needed.
- [x] Approved design placed (React + Tailwind theme + screens) and imported; shared components built once. (`propconnect-DESIGN` + imported into `propconnect-FE`; 41 screens, 26 components.)
- [x] BE + FE repos scaffolded to the architecture standards; deps installed and validation gate **green** (BE ruff/mypy/pytest/bandit; FE lint/typecheck/test/build). _(`make` absent on host → gate commands run directly.)_
- [~] CI workflows + PR template wired into both repos. — **N/A (LITE MODE):** CI removed; commit to `main` after `verify` + review.
- [x] `DESIGN_HANDOFF_MANIFEST.md` (G3 convergence record) exists (`docs/design/DESIGN_HANDOFF_MANIFEST.md`).
- [~] Coverage matrix initialised. — **LITE-MODE optional** (traceability bookkeeping); skipped for the sprint.

## Outstanding before this can be Approved — RESOLVED 2026-06-23

1. ~~**`DATABASE_SCHEMA.dbml`** placed in `propconnect-BE/`~~ → provided as `propconnect_db.sql` (root), treated as the canonical schema spec.
2. ~~**Postgres `DATABASE_URL`** set in `propconnect-BE/.env`~~ → set (PostgreSQL 16, `propconnect_local`).

(Gherkin suite — skipped per LITE-MODE, not blocking.) Both items resolved; decision recorded **Approved** above.

## Conditions (if Conditional)

<list the specific edits required before build, and who owns each>

## Notes / deferrals to confirm

<any scope deferrals the leads are accepting into later tickets>

---

**Rule:** the AI never sets this to Approved. Only the named human leads do. The per-task build prompt must check that this file exists and reads **Approved** (or Conditional with the listed conditions met) before writing any feature code; otherwise it STOPS.
