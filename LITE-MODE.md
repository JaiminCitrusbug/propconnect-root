# Dev Kit — LITE MODE kit (git & CI removed)

*This is the lite kit. The `github/` CI folder has been removed.*

> 👤 **SINGLE-DEVELOPER MODE.** One developer, one workspace. Commit straight to `main` by hand after
> `make verify` is green. Build feature-by-feature down **EXECUTION_ORDER.md**; track progress in **STATE.md**.

---

# Dev Kit — LITE MODE (2-day sprint, manual git)

**Temporary.** A slimmed way to run the kit when you need speed and will manage git by hand. It removes the git/PR/CI ceremony and the traceability bookkeeping, and **keeps only the things that actually protect product quality**. The full kit is unchanged — switch back before client handoff / production (see last section).

> The one rule that never goes away: **a task is done only when its tests actually ran green** (`make verify`, with real output). Everything else here is negotiable. That rule is not.

---

## Why dropping the git flow doesn't lower quality

CI runs the *same* checks as `make verify` (lint, type, tests, coverage, security). When you run `make verify` locally before each commit, you get the same quality signal — you only give up the *enforcement* (CI physically blocking a bad merge). For a 2-day build that you control, local `make verify` is enough. Quality lives in the **test gate + the review**, not in the git machinery.

---

## What you turn OFF in Lite Mode

- **Git flow:** no feature branches, no PRs, no branch protection. Commit straight to `main` by hand.
- **CI:** don't copy `github/workflows/*` into the repos (or just ignore them). Nothing to wait on.
- **Formal gates as files:** skip the `G4_SIGNOFF.md` file and the per-task human-gate state docs — *you* are the approver; decide and move.
- **Traceability bookkeeping:** skip the coverage matrix, audit log, accuracy metrics, and document-control headers. (These are for client repeatability, not for building fast.)
- **Standalone Gherkin suite:** skip generating the big `.feature` bundle — the per-task tests already cover the acceptance scenarios.
- **Visual-regression baselines (#11):** skip Playwright baselines; eyeball the built screen against the approved one instead.
- **Graphify:** skip (it was always optional).

## What you KEEP (this is the quality — do not drop)

- **`make verify` green before every commit** — tests/lint/type actually run, real output. The single most important habit.
- **Reuse the approved UI, don't invent it** — keeps design fidelity *and* is faster than designing from scratch.
- **Reconcile fields before building the backend** — a 5-minute check that prevents schema bugs that cost hours.
- **Fresh-eyes review for risky code** — auth, permissions, money, data integrity. A second pass in a separate chat. (Skip it only for trivial presentational tweaks.)
- **Tests for each acceptance scenario** — written *and run*.

---

## The Lite per-task loop

```
1. Pick the next task (EXECUTION_ORDER.md).
2. Backend: reconcile fields → build the API + tests.
3. Frontend: reuse the approved component + add states/API wiring.
3a. WIRE IT IN (EP-20 DoD): mount the screen into its approved per-role shell (buyer/seller/agent/
    agency) at its nav slot AND add the route + guard (RequireRole / RequireStatus). A built-but-
    unreachable screen is NOT done — no new orphans.
4. make verify  → must be GREEN with real output. Red/can't-run = not done.
5. Fresh-eyes review (separate chat) — for logic/security/data tasks only.
6. git add -A && git commit -m "feat(<TASK_ID>): ..."   (commit straight to main by hand)
7. Update STATE.md (one snapshot). Next task.
```

> **EP-20 Flow Integration (Definition-of-Done rule).** Every remaining ticket must leave its screen
> reachable: mounted into the approved shell + reachable by URL + guarded on live `/auth/me` + `/kyc/status`
> (the canonical table in `src/lib/auth/routing.ts`). The router, per-role shells, and guards already exist
> (EP-20 Pass 1). See `EP-20-FLOW-INTEGRATION-PLAN.md`.

Setup stays almost the same — **but keep `scaffold` + `make setup`**, because that's what makes the tests runnable (the quality gate depends on it). Just skip the CI copy and branch protection.

---

## Most time-consuming things you can safely avoid (ranked)

| Drop / lighten | Time saved | Quality risk if dropped |
|---|---|---|
| Git branches + PR + CI + branch protection | **High** | None for an internal sprint (local `make verify` covers it) |
| Standalone Gherkin suite (the full scenario bundle) | **High** | Low — per-task tests cover the same acceptance criteria |
| Coverage matrix + audit log + metrics + doc-control headers | Medium–High | None now (it's paperwork; regenerate later if needed) |
| Visual-regression baselines (#11) → eyeball instead | Medium | Low — manual compare to the approved screen is fine for 2 days |
| Formal G4 file + per-task human-gate docs | Medium | None — you're the approver |
| Graphify | Low | None — optional anyway |

## The red lines — do NOT cross these or quality drops

- **Don't skip running the tests.** "Looks done" without `make verify` green is the exact failure the kit exists to prevent.
- **Don't invent UI** — reuse the approved components (faster *and* correct).
- **Don't skip reconcile-fields** on the backend — cheap insurance against schema bugs.
- **Don't skip the review on the risky 20%** (auth, permissions, data, money).
- **Don't weaken a test or lower coverage to go green** — fix the code instead.

---

## Switching back to full mode (before client handoff / production)

Lite Mode is for the internal 2-day build, not final delivery. Before you hand off or deploy for real:

1. Turn the git flow back on — copy `github/workflows/*`, push, prove CI runs, enable branch protection (runbook Step 14).
2. Regenerate the records from the finished code: the Gherkin suite, coverage matrix, and audit log.
3. Do one full validation + review pass on the whole build.

Everything you kept in Lite Mode (green tests, reused UI, reconciled fields, reviewed risky code) carries straight over — so switching back is additive, not a rebuild.
