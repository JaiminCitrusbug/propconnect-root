---
trigger: manual
---

# Fresh-Eyes Code Review (invoke for the review pass)

Follow `agents/code-review.md` — the single source of truth. Run this in a **separate session** from the one that built the code (ideally a different model); a builder reviewing itself defeats the purpose.

- Read `docs/tickets/<ID>.md`, the diff, `agents/*`, and `docs/gates/<ID>.md`.
- Answer every review question with evidence (`file:line`, a value, a test name) — never "looks good".
- Record findings by severity in `docs/reviews/<ID>.md` (template: `docs/reviews/_REVIEW_REPORT_TEMPLATE.md`).
- Verdict: CHANGES REQUIRED for any Blocker/Major; else CLEAR for the human gate.
- Do not edit code, do not approve, do not output a bare "PASS".
