# Generator 3 — Bootstrap the root workspace

Run this THIRD (after tickets + prompts exist). It sets up the root workspace control files. It does **not** create your backend/frontend repos — you do that separately afterward.

---

Run the root workspace bootstrap for this AI-assisted development project.

This is a root bootstrap session only. Do not implement product features. Do not bootstrap backend or frontend repos. Do not edit application source code. Do not read `raw_csv/` (after tickets exist, the raw CSV is archival).

Read first: `CLAUDE.md`, `AGENTS.md`, `agents/*`, `docs/tickets/*`, `prompts/*`.

PRESERVE THE HARDENED FILES:
- `CLAUDE.md` and `AGENTS.md` were installed from the dev kit and already contain the gate / review / CI / human-gate / traceability / design-handoff rules. **Do not overwrite them with generic versions.** Keep them as-is; only fill `<BACKEND_REPO>` / `<FRONTEND_REPO>` if still placeholders, and verify they reference the agent standards and the per-task flow.

Create or refresh only these root-level workflow files:
- `EXECUTION_ORDER.md` — ordered list of tasks (one row per task: order, task ID, summary, ticket path, prompt path, parent story, parent epic, status). Build from `prompts/` first, cross-check `docs/tickets/`. Preserve ticket order unless a dependency clearly requires otherwise (document any reorder).
- `STATE.md` — minimal progress tracker only: current phase, G4 sign-off state, current task, completed, blocked, next task, last-updated note, **plus each in-progress/blocked task's gate state** (validation / review / visual / CI / human gate). No dependency maps here. Use `docs/_STATE_TEMPLATE.md`. **It is one current snapshot — overwrite, never append; never leave stale or contradictory lines, and keep `WORK_GRAPH.md` in sync as blockers resolve.**
- `docs/gates/G4_SIGNOFF.md` — copy from `docs/gates/_G4_SIGNOFF_TEMPLATE.md` with Decision: Pending. The build phase must not start until a human sets it to Approved.
- `WORK_GRAPH.md` — readable summary of epics/modules, stories, tasks, dependencies, affected areas, blocked/placeholder areas. Build from `docs/tickets/` + `prompts/`. Do not paste full ticket content.

Confirm the dev-kit hardening is present (report anything missing, do not invent it):
- `agents/`: validation-gate, code-review, human-gate, traceability, design-handoff, visual-fidelity, gherkin-suite, accuracy-metrics, qa-phase, document-control, quality-gate (+ tech-stack, backend, frontend, delivery, universal).
- `prompts/`: _scaffold-repos, _validate, _review, _human-gate, _ticket-qa, _coverage-matrix, _import-design-tokens, _reconcile-fields, _inject-ui-spec, _visual-check, _generate-gherkin, _qa-run, _compute-metrics, _update-audit-log.
- `agents/backend.md`, `agents/frontend.md`, `agents/tech-stack.md` present (needed to scaffold the repos); `docs/_STATE_TEMPLATE.md` and `docs/gates/_G4_SIGNOFF_TEMPLATE.md` present.
- folders: `docs/{gates,reviews,traceability,design,qa,metrics,audit}/`, `design/index/`, `features/`, `setup/`.
- the CI workflows + PR template are staged for the repos, and the tool adapter is installed.

Graphify (if available): run an initial project graph (`graphify . --mode deep --directed`, or `graphify . --update` if a graph exists). Do not fake Graphify output; if unavailable, report the exact missing command and continue.

When finished, report: files created/updated, Graphify status, number of tickets/prompts found, the first task in execution order, any missing/inconsistent prompt-ticket pairs, any missing dev-kit files, and the next exact step.
