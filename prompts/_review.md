# _review — Run the fresh-eyes review pass

Tool-neutral. Run this in a **separate context from the one that built the code** — a Claude Code `code-review` subagent, or a new Cursor/Windsurf chat (ideally a different model). You are a reviewer hunting for defects, not confirming the code is fine.

Read first:
- `agents/code-review.md` — the review standard and question list.
- `docs/tickets/<TASK_ID>.md` — acceptance criteria, Gherkin, scope.
- the diff for this task.
- `agents/*` — the standards the code must follow.
- `docs/gates/<TASK_ID>.md` — confirm the validation evidence is real.

Do:
1. Work through every review question in `agents/code-review.md`. Answer each with evidence (`file:line`, a value, a test name) — never "looks good".
2. For each problem, record severity + location + why in `docs/reviews/<TASK_ID>.md` (from `docs/reviews/_REVIEW_REPORT_TEMPLATE.md`).
3. Check each acceptance scenario has a test that really exercises it (real assertions, not trivially-passing).
4. Give a verdict: CHANGES REQUIRED if any Blocker/Major; otherwise CLEAR for the human gate, with a short note of what you inspected.

Do not:
- Edit the code (you report; the builder fixes).
- Approve or merge (that is the human gate).
- Output a bare "PASS" or wave a category through without saying what you actually checked.

Report back: the verdict, the counts by severity, and the gate-report path.
