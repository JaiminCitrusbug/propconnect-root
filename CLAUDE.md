> ⚡ **LITE MODE — temporary (2-day sprint).** Git flow & CI are removed from this kit copy.
> Ignore every PR / CI / branch-protection / remote step below. After `make verify` is green and the review
> is done, **commit straight to `main` by hand**. You may also skip the coverage matrix, audit log, metrics,
> the formal G4 file, the standalone Gherkin suite, and visual baselines. KEEP: tests green, reused UI,
> field-reconcile, and review on risky code. Full how-to: **LITE-MODE.md**.
>
> 👤 **SINGLE-DEVELOPER MODE.** One developer, one workspace, one ordered build. Work straight down
> **EXECUTION_ORDER.md** (feature by feature, dependency order); track progress in the single **STATE.md**;
> follow the per-task loop in **RUNBOOK.md** / **LITE-MODE.md**.

# CLAUDE.md

Root workspace for a combined frontend + backend AI development flow. Backend in `propconnect-BE/`, frontend in `propconnect-FE/` (approved UI in `propconnect-DESIGN/`). Each feature task is backend-first, then frontend, with UI kept as a placeholder unless the ticket carries an injected UI spec.

> Updated for the full dev-kit (Fixes #0–#10). The gate, review, traceability, and CI rules below are mandatory and tool-neutral — the same standards apply in Claude Code, Cursor, and Windsurf.

## Read These To Get Oriented

- [AGENTS.md](AGENTS.md) - which agent files to load, and the per-task gate/review/CI/human-gate flow.
- [EXECUTION_ORDER.md](EXECUTION_ORDER.md) - the ordered list of tasks.
- [STATE.md](STATE.md) - minimal progress tracker (includes each task's gate state).
- [WORK_GRAPH.md](WORK_GRAPH.md) / Graphify - module/dependency map.
- [prompts/](prompts/) - execution wrappers: `_validate`, `_review`, `_human-gate`, `_ticket-qa`, `_coverage-matrix`, `_import-design-tokens`, `_reconcile-fields`, `_inject-ui-spec`, `_visual-check`, `_generate-gherkin`, `_qa-run`, `_compute-metrics`, `_update-audit-log`.
- [docs/tickets/](docs/tickets/) - full task source of truth.
- Working folders: `docs/gates/`, `docs/reviews/`, `docs/traceability/`, `docs/design/`, `features/`, `docs/qa/`, `docs/metrics/`, `docs/audit/`.

## Important Workflow Rules

- **No feature task starts before G4.** The handoff G4 sign-off must read **Approved** in `docs/gates/G4_SIGNOFF.md` (`docs/gates/_G4_SIGNOFF_TEMPLATE.md`). If it is missing or Pending, STOP — do not write feature code.
- Do not read `raw_csv/` during implementation; tickets are the source of truth.
- The BE/FE repos are scaffolded once to the architecture standards before any task (`prompts/_scaffold-repos.md`, using `agents/backend.md` / `agents/frontend.md` / `agents/tech-stack.md`).
- Tickets are QA'd before any implementation (`prompts/_ticket-qa.md`); fix Blocker findings first.
- Each feature task is combined backend + frontend, backend first.
- UI reuses approved React+Tailwind components from the design repo; never invent UI. Backend reconciles screen fields vs the data model first (`_reconcile-fields`); frontend componentizes the approved screen + delta (`_inject-ui-spec`); the built screen is visually checked against the approved one (`_visual-check`, #11).
- **No task is done until its validation gate passes** — `prompts/_validate.md` → `docs/gates/<ID>.md` with real output, never "PASS". A check that cannot run is a BLOCKER.
- **After the gate is green, run the fresh-eyes review** in a separate context (`code-review` subagent / new chat); fix Blocker/Major before the human gate.
- **A PR merges only when CI is green AND a human approved** (`prompts/_human-gate.md`). The CI quality gate (#3) blocks merge on lint/type/test/coverage/secret/SAST failure. The AI never self-approves; human review overrides AI output.
- Every task traces US→FR→ticket→Gherkin→test; keep the coverage matrix current. No untraceable code.
- The standalone Gherkin suite (`features/`) is generated at handoff; QA runs it; coverage maps to it.
- Every generated artifact carries a doc-control header; append meaningful actions to `docs/audit/AUDIT_LOG.md`.
- After every meaningful action, update Graphify (if installed), WORK_GRAPH.md, and STATE.md (including the task's gate state).
- **`STATE.md` is one current snapshot — overwrite, never append.** Never leave stale or contradictory lines from a previous session. Keep `WORK_GRAPH.md` in sync — when a blocker resolves, fix the entry (`agents/universal.md`).
- At merge, the coverage matrix (`prompts/_coverage-matrix.md`) and audit log (`docs/audit/AUDIT_LOG.md`) are updated — these are required, not optional.

## Step zero (once per environment)

Run `make setup` so dependencies are installed and the validation gate can actually run its tests. Without ready deps, tests cannot execute and tasks must be marked BLOCKED, not done.
