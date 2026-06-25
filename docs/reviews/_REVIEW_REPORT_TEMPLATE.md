# Review Report — <TASK_ID>

- Task: <TASK_ID> — <summary>
- Date: <YYYY-MM-DD>
- Reviewer: <code-review subagent | separate Cursor/Windsurf session> (NOT the builder)
- Reviewed: diff + `docs/tickets/<ID>.md` + `agents/*` + `docs/gates/<ID>.md`

## Findings

| # | Severity | Location (file:line) | Finding | Why it matters |
|---|----------|----------------------|---------|----------------|
| 1 | Blocker / Major / Minor / Nit | `path:line` | <what is wrong> | <impact> |
| 2 | | | | |

> Every finding needs a real location and a reason. If a category is clean, say what you inspected, e.g. "Security: checked authz on all 3 new endpoints (`uploads.py:22,40,71`) — all enforce `require_role`."

## Acceptance-scenario check

| Ticket scenario | Test that exercises it | Real assertions? | OK? |
|-----------------|------------------------|------------------|-----|
| <scenario 1> | <file::test> | yes/no | yes/no |

## Summary

- Blocker: <n>   Major: <n>   Minor: <n>   Nit: <n>
- Verdict: **CHANGES REQUIRED** (any Blocker/Major) / **CLEAR for human gate** (no Blocker/Major)
- What I inspected and how (so the human can trust this pass): <1–3 lines>

> The reviewer reports only. Blocker/Major → back to BUILD, fix, re-validate, re-review. The human gate (Fix #4) decides after this is clear.
