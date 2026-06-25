# Traceability & Coverage

Tool-neutral standard. Every requirement must be traceable end to end, and nothing may exist outside that chain.

## The chain

```
User Story (US) → Functional Requirement (FR, from SRS where present)
   → Ticket (docs/tickets/<ID>) → Gherkin scenario → Test → Gate result (docs/gates/<ID>)
```

## The rules

- No ticket without a linked US (and an FR where an SRS exists).
- No Gherkin scenario without a linked US/FR.
- No test that does not trace to a scenario or FR.
- No development task outside approved scope — anything extra is a change request, never silent scope.
- Every acceptance scenario must have at least one test that *really* exercises it (confirmed in the gate report, Fix #1, and the review, Fix #2).

## The coverage matrix

A living table at `docs/traceability/COVERAGE_MATRIX.md`, one row per acceptance scenario (or per FR). Columns: US, FR, Ticket, Scenario, Test(s), Gate status (from `docs/gates/`), Review status (from `docs/reviews/`). Refreshed as each task's gate report lands. A row with an empty Test, or a red/blocked Gate, is a **gap**.

## Two procedures

- `prompts/_ticket-qa.md` — run once after tickets are generated, **before any implementation**: catch noise, garbled text, missing fields, and broken references in the source-of-truth tickets.
- `prompts/_coverage-matrix.md` — build and refresh the matrix, and flag gaps.

## Why ticket-QA matters

`docs/tickets/` is what the code is built from. The CSV→ticket conversion can pass through encoding noise (stray `?` glyphs where an em-dash belonged) and dropped words ("the backend must robust CSV parsing"). Garbled requirement in → garbled code out. A short QA pass on the tickets, before any code, protects the whole chain.

## Portability

Single source of truth = this file. Adapters point here:
- Claude Code — `AGENTS.md` pointer; the two procedures can run as the main agent or a subagent.
- Cursor — `.cursor/rules/traceability.mdc`.
- Windsurf — `.windsurf/rules/traceability.md`.
