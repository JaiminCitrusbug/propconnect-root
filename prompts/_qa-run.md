# _qa-run — Run the QA phase and produce the four artifacts

Tool-neutral. Run per release candidate (or per sprint). Drives off the Gherkin suite and coverage matrix.

Read first:
- `agents/qa-phase.md` — the standard.
- `features/*` + `features/README.md` (#7) — the suite to run, by tag.
- `docs/traceability/COVERAGE_MATRIX.md` (#6) — what must be covered.
- `docs/gates/*` + `docs/reviews/*` (#1/#2/#4) — per-task gate states.

Do:
1. **Execution checklist** — for each coverage area (functional, regression, UI, API, role/permission, security, data, edge, negative, browser, responsive, a11y, performance), run the relevant Gherkin tag slice or note it for human/exploratory testing. Record run / result / evidence into `docs/qa/QA_EXECUTION_CHECKLIST.md`.
2. **Defect log** — for each failure, create a classified entry (severity × priority × type, linked US/FR/ticket/scenario, escaped-dev-gates? yes/no) in `docs/qa/DEFECT_LOG.md`.
3. **Regression impact** — from what changed this release, list the touched areas/scenarios and the regression slice to re-run, in `docs/qa/REGRESSION_IMPACT.md`.
4. **Release readiness** — assemble the go/no-go basket into `docs/qa/RELEASE_READINESS.md`, with a recommended go / no-go and the reasons.

Do NOT:
- Mark a coverage area passed without evidence, or treat "not run" as a pass.
- Sign off the final QA approval or the go/no-go — flag those for the human QA owner.
- Do exploratory / UI-UX judgement and claim it as done — list it as human-owned and pending.

Report back: areas run vs pending-human, open defects by severity, escaped-gate count, and the recommended go/no-go.
