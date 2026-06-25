---
trigger: manual
---

# Accuracy Metrics (invoke for the metrics rollup)

Follow `agents/accuracy-metrics.md` — the single source of truth.

- Compute the rollup with `prompts/_compute-metrics.md` into `docs/metrics/METRICS_REPORT_<period>.md`.
- Every number cites the artifact it came from. A metric whose source does not exist yet is recorded "not yet measurable — needs <Fix>", never 0 or a guess.
- Show actual beside target; do not assert the 90–95% figure without the basket behind it; do not average unlike metrics into one vanity number.
