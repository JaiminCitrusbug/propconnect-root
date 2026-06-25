# _validate — Run the Validation Gate for the current task

Tool-neutral. Use this at the END of every feature task, after backend and frontend implementation, before marking the task done.

Read first:
- `agents/validation-gate.md` — the Definition of Done.
- `agents/tech-stack.md` — approved commands and versions.
- `docs/tickets/<TASK_ID>.md` — the acceptance criteria / Gherkin scenarios to map tests to.

Do:
1. Identify the lint, type-check, test, build, and coverage commands for the stack(s) you touched.
2. Run each one. Capture the real command, exit status, and output — do not summarise from memory.
3. Map every Gherkin scenario in the ticket to the test that covers it. Note any scenario with no test.
4. Fill `docs/gates/<TASK_ID>.md` from `docs/gates/_GATE_REPORT_TEMPLATE.md` with the actual output — never a bare "PASS".
5. If any check cannot run (missing dependency, denied install, no DB, no network): STOP, record a BLOCKER, leave the task BLOCKED. Do not mark it done.
6. Set the final status: DONE only if every check is green with pasted evidence AND every acceptance scenario has a passing test; otherwise BLOCKED or PENDING-REVIEW.

Do not:
- Claim a suite passed if it did not execute.
- Skip, xfail, comment out, or weaken a test to go green.
- Lower the coverage threshold to pass.

Report back: the final status, the gate-report path, and any blockers — in one short summary.
