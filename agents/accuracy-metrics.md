# Accuracy Metrics

Tool-neutral standard. Turns the 90–95% accuracy target into a measured number, by aggregating the data the other fixes already produce. ADLC §24: *do not assume 90–95% is achieved — treat it as a target to validate, and measure it every pilot.*

## The honesty rules

- **Measured, not claimed.** Every number cites the artifact it was computed from. No number without a source.
- **Not-yet-measurable is a valid value.** A metric whose source artifact does not exist yet (SonarQube before Fix #3; QA defect leakage before Fix #9; deployment issues before Phase 4) is recorded as "not yet measurable — needs X", never guessed or left blank as if it were zero.
- **Target ≠ actual.** Show the target beside the actual. The overall 90–95% is a derived figure validated from the metrics below, not an assumption applied to them.

## The metrics, formulas, and sources

| Metric | Formula | Source artifact | Target |
|--------|---------|-----------------|--------|
| Requirement coverage % | covered scenarios ÷ total scenarios | `docs/traceability/COVERAGE_MATRIX.md` (#6) | ≥ 95% |
| Traceability completeness % | rows with full US→FR→ticket→test ÷ total rows | COVERAGE_MATRIX (#6) | 100% |
| Orphan tests | tests with no traceable scenario/FR | COVERAGE_MATRIX (#6) | 0 |
| Missed requirements | uncovered scenarios + in-scope tickets not implemented | COVERAGE_MATRIX + EXECUTION_ORDER/STATE | 0 |
| Validation-gate first-pass rate % | tasks green on first validate ÷ tasks | `docs/gates/` (#1) | trend ↑ |
| Human-correction % | tasks with review CHANGES-REQUIRED or human gate Conditional/Rejected ÷ tasks reviewed | `docs/reviews/` + gate human section (#2/#4) | trend ↓ |
| Rework % | tasks Rejected at least once ÷ tasks | gate states / git (#4) | trend ↓ |
| Review findings by severity | sum Blocker/Major/Minor across reviews | `docs/reviews/` (#2) | Blocker/Major → 0 at merge |
| Hallucination / error count | review + ticket-QA findings tagged invented/incorrect | `docs/reviews/` + TICKET_QA_REPORT (#2/#6) | trend ↓ |
| Duplicate requirements | duplicates flagged | TICKET_QA_REPORT + reviews (#6/#2) | 0 |
| Ticket-QA findings by severity | counts from the ticket-QA pass | `docs/traceability/TICKET_QA_REPORT.md` (#6) | Blocker → 0 before build |
| Jira import error count | rows failing import | the Jira import log (manual) | 0 |
| Gherkin execution readiness % | scenarios with passing step defs ÷ total scenarios | `features/` (#7) + `docs/gates/` (#1) | ≥ 95% |
| QA defect leakage | defects found in QA after a task was "done" ÷ tasks | QA phase artifacts (Fix #9) | not yet measurable |
| SonarQube pass/fail + new-code coverage % | from CI | CI / Sonar (Fix #3) | pass; coverage ≥ 80% |
| Deployment issue count | post-release issues in the first window | Phase 4 monitoring | not yet measurable |

## What "accuracy" means here

There is no single magic number. "90–95% practical accuracy" is validated as a small basket: high requirement coverage, full traceability, low human-correction and rework, near-zero escaped Blocker/Major defects, and (once available) a passing Sonar gate and low QA leakage. The report shows the basket, the targets, and where each actual stands — so the claim is auditable.

## When to run

Per sprint, per pilot, and at release. Refreshed from the current artifacts each time — it computes, it does not store opinions.

## Portability

Single source of truth = this file. Adapters point here (Claude Code `AGENTS.md`; Cursor/Windsurf rules).
