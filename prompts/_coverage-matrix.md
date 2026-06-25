# _coverage-matrix — build / refresh the requirement-coverage matrix

Tool-neutral. Build it at handoff (once tickets + Gherkin exist) and refresh it as each task's gate report lands.

Read:
- `docs/tickets/*`
- the SRS / FR list, if present
- the test files
- `docs/gates/*` (validation results) and `docs/reviews/*` (review results)

Do:
1. Create one row per acceptance scenario (or per FR). Fill: US, FR, Ticket, Scenario, Test(s), Gate status, Review status.
2. Map each scenario to the test(s) that exercise it — use the gate report's scenario→test map where available, otherwise read the test files.
3. Flag gaps:
   - a scenario with no test,
   - a ticket with no scenario,
   - a test that traces to no scenario/FR (orphan test),
   - an FR with no ticket,
   - a row with a red or blocked gate.
4. Write `docs/traceability/COVERAGE_MATRIX.md` with a short Gaps summary at the top, then the full table.

Do NOT invent links. If a mapping is unclear, record it as a gap for a human to resolve — never guess a trace.

Report back: scenarios total / covered / uncovered, orphan tests, and FRs with no ticket.
