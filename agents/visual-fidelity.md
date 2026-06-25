# Visual Fidelity Check

Tool-neutral standard. The dev gates verify the UI is *functionally* correct (it builds, tests pass, follows the rules). This adds the missing check: the built screen **visually matches the approved design**. It's the "render it and look" lesson from the design phase, made automatic.

## What it does

For each screen with an approved component (Fix #5), render the **built** screen and compare it to the **approved** screen. Differences beyond a small tolerance fail the check.

- Tool: Playwright visual-regression (screenshot comparison) — free, already in the FE stack (`@playwright/test`).
- The approved component (from the design repo) is the **baseline**; the built screen is the candidate.
- Run at the responsive breakpoints the design defines (mobile / tablet / desktop), and for the key states where the approved design shows them.

## Where it runs (two layers, like the other gates)

1. **Per frontend task (local)** — `prompts/_visual-check.md`: render the screen, diff against the baseline, attach the diff to the gate report. Catches drift while context is fresh.
2. **CI (the wall)** — a `visual-regression` job on the PR fails the build if the diff exceeds tolerance, so a visually-wrong screen cannot merge.

## The rules

- **Baseline = the approved screen, never a previous build.** Drift is measured against design, not against yesterday's code.
- **A diff is a finding, not auto-accepted.** If the build legitimately differs (the design changed), the baseline is updated **only** after a human confirms — never silently re-baselined to make the check pass.
- **Tolerance is small and explicit** (e.g. ≤ 0.1% pixels), set in config — not loosened to pass.
- **States + breakpoints** the design defines must be covered, not just the default desktop view.
- This is **visual** fidelity only; functional behaviour stays with the other gates.

## How it connects

- Consumes Fix #5's approved component as the baseline and the `component-map` index to know which screens to check.
- Feeds Fix #8: "visual-fidelity pass %" becomes a measurable metric.
- Sits in the per-task chain after the build, alongside validation/review, and as a CI status check before the human gate.

## Portability

Single source = this file. The check itself is Playwright (tool-agnostic). Adapters: a `_visual-check` prompt any tool can run; CI enforces it server-side.
