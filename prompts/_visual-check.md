# _visual-check — Compare the built screen to the approved design

Tool-neutral. Run at the end of a **frontend** task, after the build, before the human gate.

Read first:
- `agents/visual-fidelity.md` — the standard.
- `design/index/component-map.md` — the approved component (baseline) for this screen.
- the approved component in the design repo — the baseline.

Do:
1. Render the built screen at each breakpoint the design defines (mobile / tablet / desktop) and for the states the approved design shows.
2. Screenshot-compare against the approved component as the baseline (Playwright `toHaveScreenshot`), tolerance from config.
3. If within tolerance → record PASS with the comparison artifact path in `docs/gates/<ID>.md`.
4. If it exceeds tolerance → it's a FINDING: attach the diff image, describe what differs (spacing, colour, layout), and send back to the build. Do NOT update the baseline to pass.
5. Only update the baseline if a human confirms the design legitimately changed.

Do NOT:
- Re-baseline against a previous build to go green.
- Loosen the tolerance to pass.
- Treat "it builds and tests pass" as visual fidelity — that's a different gate.

Report back: screens/states/breakpoints checked, PASS or the diffs found, and whether anything needs a human design call.
