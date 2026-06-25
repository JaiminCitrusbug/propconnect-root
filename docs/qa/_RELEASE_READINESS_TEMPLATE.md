# Release Readiness Report — <release>

- Date: <YYYY-MM-DD>   ·   QA owner: <name>   ·   Build: <ref>

## Go / No-Go basket

| Criterion | Status | Source |
|-----------|--------|--------|
| All critical / business-critical scenarios pass | yes / no | QA_EXECUTION_CHECKLIST |
| Zero open Blocker/Critical defects | yes / no | DEFECT_LOG |
| Requirement coverage ≥ target | <x%> / ≥95% | COVERAGE_MATRIX (#6) |
| Regression suite green | yes / no | REGRESSION_IMPACT |
| Security checks done | yes / no | checklist + `@security` |
| Accessibility / responsiveness / performance (where required) | yes / no / n-a | checklist |
| Per-task gates green for every shipped ticket | yes / no | docs/gates/ (#1/#2/#4) |
| SonarQube gate passed | yes / no / not-yet (Fix #3) | CI |
| Known issues documented | yes / no | DEFECT_LOG |
| Client sign-off | obtained / pending | — |

## Known issues shipping (non-blocking)

- <D-0xx — severity — why acceptable to ship>

## Recommendation

- Recommended: **GO** / **NO-GO**
- Reasons: <...>

> No-go if any Blocker/Critical defect is open or any critical scenario fails. This report recommends; the **final go/no-go is a human (QA owner + Tech Lead) decision**.
