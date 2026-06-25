# Universal Standard (testing, git, code quality, session discipline)

Tool-neutral standard, always loaded on every task. The habits that apply no matter which layer or tool. Security/NFR in `agents/delivery.md`; stack/commands in `agents/tech-stack.md`.

## Source of truth & scope

- **Tickets are the source of truth.** Build from `docs/tickets/<TASK_ID>.md`; do **not** read `raw_csv/` during implementation, and do not trust old chat memory.
- **Never invent scope, requirements, or UI.** A gap is flagged for a human, not filled in. No work outside approved scope.
- **Everything traces** US → FR → ticket → Gherkin → test. No untraceable code, test, or ticket. Keep the coverage matrix current (`prompts/_coverage-matrix.md`).

## Testing

- Tests are **written and RUN**; "written but not executed" is BLOCKED, not done (`agents/validation-gate.md`).
- Cover the acceptance scenarios in the ticket — positive, negative, and the edge cases named. Every Gherkin scenario maps to a test.
- Don't skip/xfail/weaken a test or lower the coverage threshold to go green. Fix the code or report the blocker.

## Git

- **Small, reviewable batches** — one task per branch (`feat/<TASK_ID>-<slug>`), backend-first then frontend.
- Conventional commit messages referencing the task id (e.g. `feat(DS-02-1): upload endpoint`).
- A PR per task; **CI green AND a non-author review before merge**; the author never self-approves.
- Stacked work: note the parent and rebase order in the PR and `STATE.md`.

## Code quality

- Match the layer's structure (`agents/backend.md` / `agents/frontend.md`); no cross-layer leakage.
- One shape per contract; no duplicated error bodies or second palettes.
- The fresh-eyes review (`agents/code-review.md`) runs in a separate context; fix Blocker/Major before the human gate.

## Session discipline (keep the control files honest)

- **`STATE.md` is one current snapshot — overwrite, never append.** Do not leave stale or contradictory lines from a previous session. It tracks only: current phase, current/next task, completed, blocked, and each in-progress task's gate state.
- **Update `WORK_GRAPH.md` when reality changes** — when a blocker is resolved or a dependency shifts, fix the entry; never let it disagree with `STATE.md`.
- After every meaningful action, update `STATE.md`, `WORK_GRAPH.md` (and Graphify if installed), and append to `docs/audit/AUDIT_LOG.md`.
- At the end of a task, the gate report, review report, coverage matrix, and audit log are all current — not "to do later".
