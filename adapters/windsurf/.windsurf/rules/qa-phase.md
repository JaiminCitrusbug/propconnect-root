---
trigger: manual
---

# QA Phase (invoke for the QA run)

Follow `agents/qa-phase.md` — the single source of truth.

- Run the QA pass with `prompts/_qa-run.md`, producing the four artifacts in `docs/qa/`.
- Run Gherkin tag slices for each coverage area; record real evidence. "not run / not applicable" is recorded honestly, never a silent pass.
- Classify every defect (severity × priority × type, linked US/FR/ticket/scenario, escaped-dev-gates?).
- Recommend go/no-go, but never sign off final QA approval or exploratory/UI-UX judgement — those are human-owned.
