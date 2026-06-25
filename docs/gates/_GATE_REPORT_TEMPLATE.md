# Gate Report — <TASK_ID>

- Task: <TASK_ID> — <summary>
- Date: <YYYY-MM-DD>
- Stack touched: <backend | frontend | both>
- Implemented by: <Claude Code | Cursor | Windsurf | human>
- Reviewer (human): <name or "pending">   <!-- G4 human gate — filled at review time -->

## 1. Validation Checks (actual output required)

| Check | Command | Result | Evidence (summary line) |
|-------|---------|--------|-------------------------|
| Format / lint | `<cmd>` | pass / fail / blocked | <e.g. "0 problems"> |
| Type-check | `<cmd>` | pass / fail / blocked | <e.g. "0 errors"> |
| Unit tests | `<cmd>` | pass / fail / blocked | <e.g. "31 passed, 0 failed"> |
| Integration tests | `<cmd>` | pass / fail / blocked | <e.g. "16 passed, 0 failed"> |
| Build | `<cmd>` | pass / fail / blocked | <e.g. "build succeeded"> |
| Coverage (new/changed code) | `<cmd>` | pass / fail / blocked | <e.g. "86% ≥ 80%"> |

> Paste raw output for each check in the Appendix. Do not mark a check "pass" without its output.

## 2. Acceptance-Criteria Coverage

Map every Gherkin scenario in the ticket to the test that exercises it.

| Ticket scenario | Covering test (file::name) | Status |
|-----------------|----------------------------|--------|
| <scenario 1> | <test> | covered / uncovered |
| <scenario 2> | <test> | covered / uncovered |

## 3. Blockers

- <none — or the exact blocker, e.g. "pip install denied → fastapi import fails → pytest cannot collect → suite did not run">

## 4. Status

- [ ] All checks green, with pasted evidence
- [ ] Every acceptance scenario has a covering, passing test
- [ ] No skipped / xfail / commented test used to pass
- [ ] No coverage threshold lowered to pass
- [ ] Blockers: none

Final status: **DONE** / **BLOCKED** / **PENDING-REVIEW**

(DONE requires every box checked. Any unchecked box → BLOCKED or PENDING-REVIEW, never DONE.)

## Appendix — Raw Command Output

```
<paste each command and its full output here>
```
