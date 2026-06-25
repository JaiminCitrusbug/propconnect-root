# Regression Impact Analysis — <release / sprint>

- Date: <YYYY-MM-DD>   ·   Changes since: <previous release / tag>

## What changed

| Change (ticket / CR) | Area touched | Shared/affected areas (from WORK_GRAPH) |
|----------------------|--------------|------------------------------------------|
| DS-… | <module> | <downstream areas this ripples into> |

## Regression slice to re-run

| Affected area | Gherkin scenarios to re-run (tags) | Why |
|---------------|-------------------------------------|-----|
| <area> | `@regression @ticket-…` | <changed dependency> |

## Result

- Regression slice run: <which> · Result: pass / fail
- New regressions found: <n> (logged in DEFECT_LOG)
- Areas NOT re-tested and why: <list — honest, not silent>
