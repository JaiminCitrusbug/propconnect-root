# _compute-metrics — Compute the accuracy rollup from the artifacts

Tool-neutral. Run per sprint / pilot / release. It reads the existing artifacts and computes the numbers — it does not invent or estimate.

Read:
- `agents/accuracy-metrics.md` — the metric definitions, formulas, sources, targets.
- `docs/traceability/COVERAGE_MATRIX.md` and `docs/traceability/TICKET_QA_REPORT.md` (#6)
- `docs/gates/*` (#1) and `docs/reviews/*` (#2)
- the human-gate sections in the gate reports (#4)
- `features/*` + `features/README.md` (#7)
- CI / SonarQube output and the Jira import log, if they exist.

Do:
1. For each metric in the standard, compute the value from its source artifact, and record the source path used.
2. If a metric's source does not exist yet, record "not yet measurable — needs <Fix #3 / #9 / Phase 4>". Do NOT write 0 or guess.
3. Put each actual beside its target and a ↑/↓/→ trend vs the previous report if one exists.
4. Write `docs/metrics/METRICS_REPORT_<period>.md` from the template, with a short verdict: is the 90–95% basket being met, and which metrics are off-target.

Do NOT:
- Produce any number without naming the artifact it came from.
- Treat a missing source as zero, or assert the 90–95% figure without the basket behind it.
- Average unlike metrics into one vanity number — show the basket.

Report back: the period, which metrics are on/off target, which are not-yet-measurable, and the top 1–3 actions the numbers suggest.
