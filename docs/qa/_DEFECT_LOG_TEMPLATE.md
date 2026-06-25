# Defect Log — <release / sprint>

| ID | Severity | Priority | Type | Summary | US / FR / Ticket / Scenario | Escaped dev gates? | Status |
|----|----------|----------|------|---------|------------------------------|--------------------|--------|
| D-001 | Blocker/Critical/Major/Minor/Trivial | P1–P4 | functional/security/UI-UX/performance/data/regression/accessibility | <what's wrong> | US-… / FR-… / DS-… / @scenario | yes/no | open/fixed/verified/wontfix |

Definitions:
- Severity = impact if it ships. Priority = how soon to fix. Type = which area.
- **Escaped dev gates** = the defect got past #1/#2/#4 during development. Count of "yes" feeds QA-defect-leakage (Fix #8) — a high count means the dev gates need tightening.

## Summary

- Open by severity: Blocker <n> · Critical <n> · Major <n> · Minor <n> · Trivial <n>
- Escaped-gate defects: <n>
- Release blockers (Blocker/Critical open): <n>   → must be 0 for go.
