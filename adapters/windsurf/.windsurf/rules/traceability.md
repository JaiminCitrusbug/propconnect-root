---
trigger: manual
---

# Traceability & Coverage (invoke for the QA and matrix passes)

Follow `agents/traceability.md` — the single source of truth.

- After tickets are generated and before any implementation, run the ticket-QA pass (`prompts/_ticket-qa.md`) in a fresh session. Report findings into `docs/traceability/TICKET_QA_REPORT.md`. Do not rewrite requirements — a human fixes the source ticket.
- At handoff and as gate reports land, refresh the coverage matrix (`prompts/_coverage-matrix.md`) into `docs/traceability/COVERAGE_MATRIX.md`. Flag every uncovered scenario, orphan test, and unticketed FR. Never invent a trace — flag unclear mappings as gaps.
