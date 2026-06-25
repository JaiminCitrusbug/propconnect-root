# QA Execution Checklist — <release / sprint>

- Date: <YYYY-MM-DD>   ·   QA owner: <name>   ·   Build: <ref>

| Coverage area | How run (Gherkin tag / manual) | Result | Evidence | Notes |
|---------------|--------------------------------|--------|----------|-------|
| Functional | `@positive @negative` | pass / fail / partial | <run output / count> | |
| Regression | `@regression` | | | |
| UI | manual + `@positive` | | | human UI/UX judgement |
| API | `@positive @negative` (API scenarios) | | | |
| Role / permission | `@role @permission` | | | |
| Security | `@security` + checks | | | |
| Data validation | `@validation` | | | |
| Edge cases | `@edge` + exploratory | | | human exploratory |
| Negative paths | `@negative` | | | |
| Browser compatibility | manual matrix | | | human |
| Mobile responsiveness | manual | | | human |
| Accessibility | automated + manual | | | contrast/focus/alt |
| Performance | where required | | | NFR targets |

Legend: pass / fail / partial / not-run / not-applicable. "not-run" and "not-applicable" are recorded honestly — never as a silent pass.

Human-owned, pending sign-off: exploratory testing, UI/UX judgement, business-critical validation, final QA approval.
