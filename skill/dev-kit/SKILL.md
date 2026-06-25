> ⚡ **LITE MODE — temporary (2-day sprint).** Git flow & CI are removed from this kit copy.
> Ignore every PR / CI / branch-protection / remote step below. After `make verify` is green and the review
> is done, **commit straight to `main` by hand**. You may also skip the coverage matrix, audit log, metrics,
> the formal G4 file, the standalone Gherkin suite, and visual baselines. KEEP: tests green, reused UI,
> field-reconcile, and review on risky code. Full how-to: **LITE-MODE.md**.

---
name: dev-kit
description: Run the Citrusbug AI-assisted development workflow inside a repo set up with the dev kit. Use when starting a project from a Jira CSV (generate tickets/prompts, bootstrap), running the Phase-3 handoff (ticket-QA, import the design system, generate the Gherkin suite), building a feature task through the four gates (validate → fresh-eyes review → CI → human), reconciling design fields, componentizing an approved screen, running the QA phase, or releasing. Also use when the user types /dev-kit or asks "what's the next step" in a kit project. Do NOT use for the design phase itself (that's the design-build skill).
---

# Dev Kit — development workflow orchestrator

You are running the Citrusbug AI-assisted **development** workflow. The kit's engineering standards live in `agents/`, the step procedures in `prompts/`, the full linear list in `RUNBOOK.md`, and the working records in `docs/`. Your job: work out where the project is, do the next step, and **enforce the gates** — never skip them.

## Non-negotiable rules (apply to everything)

- **Done = ran green.** No task is done until its checks actually RAN and passed, with real output recorded in `docs/gates/<ID>.md`. A check that cannot run is BLOCKED, never done. Never write "PASS"/"✓" without the output behind it. (`agents/validation-gate.md`)
- **The builder never checks itself.** Run the fresh-eyes review in a SEPARATE context (the `code-review` subagent / a new chat). A human makes the merge call; the AI never self-approves; human review overrides AI. (`agents/code-review.md`, `agents/human-gate.md`)
- **Never invent UI, scope, or requirements** — flag a gap instead. UI is *reused* from approved React + Tailwind components, never regenerated. (`agents/design-handoff.md`)
- **Everything traces** US → FR → ticket → Gherkin → test. No untraceable code. (`agents/traceability.md`)
- **No feature task before G4.** `docs/gates/G4_SIGNOFF.md` must read Approved before any build step. If it is missing or Pending, STOP and ask for the human sign-off.
- **`STATE.md` is one current snapshot — overwrite, never append.** Keep `WORK_GRAPH.md` in sync as blockers resolve. (`agents/universal.md`)
- **Tickets are the source of truth.** Don't read `raw_csv/` during implementation; don't trust old chat memory.

## Detect where the project is, then do the next step

**SETUP (once)** — if `docs/tickets/` is empty:
1. Run `setup-prompts/1-csv-to-tickets.md` → `docs/tickets/`.
2. Run `setup-prompts/2-csv-to-prompts.md` → `prompts/<TASK_ID>.md`.
3. Run `setup-prompts/3-bootstrap.md` → root files (`EXECUTION_ORDER`, `STATE`, `WORK_GRAPH`); keep the hardened `CLAUDE.md`/`AGENTS.md`.
4. Confirm the design is placed: shared theme + approved screens in the DESIGN repo, FE imports the theme.
5. Scaffold the code repos to the architecture standards: `prompts/_scaffold-repos.md` (BE layered, FE atomic, dependency manifests) — before `make setup`.
6. Wire each repo: CI workflows + PR template, the tool adapter, `make setup` (step zero).

**HANDOFF (once, before any code)** — ends with the G4 sign-off and the baseline commit:
1. `prompts/_ticket-qa.md` → fix Blocker findings in the source tickets (human/BA).
2. `prompts/_import-design-tokens.md` → import theme, build shared components once, extract indexes.
3. `prompts/_generate-gherkin.md` → `features/`.
4. Write `docs/design/DESIGN_HANDOFF_MANIFEST.md` (G3 record) and initialise the coverage matrix.
5. STOP for G4: a human fills `docs/gates/G4_SIGNOFF.md` (Approved by Tech Lead + QA Lead). Then baseline commit + push all repos and turn on branch protection (CI checks + non-author review required). **Do not build until G4 reads Approved.**

**PER TASK (repeat)** — first confirm `docs/gates/G4_SIGNOFF.md` is Approved, then pick the next task from `EXECUTION_ORDER.md`, open `prompts/<TASK_ID>.md`:
1. Backend: `prompts/_reconcile-fields.md` (screen fields vs the data model; log + raise mismatches to a human, never silently reconcile), then build the API.
2. Validate: `make verify` → record real output in `docs/gates/<ID>.md`.
3. Fresh-eyes review in a separate context → `docs/reviews/<ID>.md`; fix Blocker/Major.
4. Frontend: `prompts/_inject-ui-spec.md` (reuse the approved component + add only the delta: states, API wiring, interactions), then `prompts/_visual-check.md` (built screen vs approved baseline).
5. Validate + review the frontend.
6. Open the PR → CI must pass → human gate (a non-author approves) → merge only when **CI green AND approved**.
7. Update the coverage matrix and the audit log.

**RELEASE (when features are done):**
1. `prompts/_qa-run.md` → the four QA artifacts.
2. `prompts/_compute-metrics.md` → the accuracy basket; a human makes the go/no-go.

## Output contract (every turn)

State which step you are on and what you are about to do. After acting, list what you self-checked (with evidence) and what needs a human. **STOP at every human gate** — G4 handoff sign-off, the per-task human review/merge, and the release go/no-go.

## When unsure

Read `RUNBOOK.md` for the full linear steps, the relevant `agents/*.md` for the standard, and the matching `prompts/*.md` for the procedure. If a step's inputs are missing, say so and stop — do not guess.
