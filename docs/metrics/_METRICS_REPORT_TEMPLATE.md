# Accuracy Metrics Report — <period (sprint / pilot / release)>

- Date: <YYYY-MM-DD>
- Scope: <which tasks / tickets this covers>
- Computed from: COVERAGE_MATRIX, docs/gates/, docs/reviews/, TICKET_QA_REPORT, features/, CI (if present)

## Scoreboard

| Metric | Actual | Target | Trend | Source |
|--------|--------|--------|-------|--------|
| Requirement coverage % | <x%> | ≥ 95% | ↑/↓/→ | COVERAGE_MATRIX |
| Traceability completeness % | <x%> | 100% | | COVERAGE_MATRIX |
| Orphan tests | <n> | 0 | | COVERAGE_MATRIX |
| Missed requirements | <n> | 0 | | COVERAGE_MATRIX + STATE |
| Validation-gate first-pass rate % | <x%> | trend ↑ | | docs/gates/ |
| Human-correction % | <x%> | trend ↓ | | docs/reviews/ + gate human section |
| Rework % | <x%> | trend ↓ | | gate states / git |
| Review findings (Blocker/Major/Minor) | <b/m/n> | B,M → 0 at merge | | docs/reviews/ |
| Hallucination / error count | <n> | trend ↓ | | reviews + TICKET_QA_REPORT |
| Duplicate requirements | <n> | 0 | | TICKET_QA_REPORT + reviews |
| Ticket-QA findings (Blocker/Major/Minor) | <b/m/n> | B → 0 before build | | TICKET_QA_REPORT |
| Jira import error count | <n> | 0 | | Jira import log |
| Gherkin execution readiness % | <x%> | ≥ 95% | | features/ + docs/gates/ |
| QA defect leakage | not yet measurable — needs Fix #9 | — | | — |
| SonarQube pass/fail + new-code coverage % | not yet measurable — needs Fix #3 | pass; ≥ 80% | | — |
| Deployment issue count | not yet measurable — needs Phase 4 | — | | — |

## Verdict (the 90–95% basket)

- Is the basket being met? <yes / partially / no — which metrics are off-target>
- Not-yet-measurable (do not count as pass): <list>
- Top actions the numbers suggest:
  1. <...>

> No number appears here without a named source. "Not yet measurable" is recorded honestly, never as 0. The 90–95% figure is validated from this basket, not assumed.
