# _human-gate — Prepare the human review pack

Tool-neutral. Run after the validation gate is GREEN, to make the human's review fast and focused.

Read first:
- `agents/human-gate.md` — the gate standard.
- `docs/tickets/<TASK_ID>.md` — acceptance criteria / Gherkin.
- `docs/gates/<TASK_ID>.md` — the validation results.
- The diff for this task.

Do:
1. Confirm the validation gate is GREEN. If it is not, STOP — fix first; do not request review on red or blocked work.
2. Assemble a short review pack for the human:
   - the ticket's acceptance criteria and Gherkin scenarios,
   - a concise diff summary (what changed, where),
   - the gate report (checks + evidence + scenario→test map),
   - any risks, assumptions, or decisions you want a human to judge.
3. Append the Human Gate (G4) section to `docs/gates/<TASK_ID>.md` from `docs/gates/_HUMAN_GATE_SECTION.md`, with Reviewer = pending.
4. Set the task state to PENDING-REVIEW and name the reviewer role required (peer / Tech Lead / QA Lead).
5. Surface anything you are unsure of explicitly — do not bury it.
6. Before requesting merge, confirm the required records are current (these are part of done, not afterthoughts):
   - coverage matrix updated (`prompts/_coverage-matrix.md`) — the task's scenarios map to tests, no new orphans;
   - audit log appended (`prompts/_update-audit-log.md` → `docs/audit/AUDIT_LOG.md`);
   - the visual check (#11) passed for any built screen.

Do not:
- Approve your own work, or set Approved / Conditional / Rejected yourself — only a human sets the state.
- Request review on work that is red, blocked, or missing evidence.

Report back: the gate-report path, the reviewer role required, and the top 1–3 things you want the human to look at.
