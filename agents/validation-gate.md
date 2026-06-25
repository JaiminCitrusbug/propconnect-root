# Validation Gate (Definition of Done)

Tool-neutral standard. Applies to any AI coding agent — Claude Code, Cursor, Windsurf — or a human. A task is not "done" because code was written. It is done only when the checks below have actually RUN and PASSED, with real output recorded.

## The Rule

A task is DONE only when every required check has been EXECUTED and passed, and the evidence is recorded in `docs/gates/{TASK_ID}.md`.

Writing tests is not the same as running them. A task with tests written but not executed is NOT done — it is BLOCKED.

## Required Checks

Use the touched stack's commands (from `agents/tech-stack.md` or the repo's own scripts):

- Format + lint — zero errors.
- Type-check — zero errors.
- Tests for every layer touched (unit + integration; e2e when the ticket names a critical journey) — all pass.
- Build / compile — succeeds.
- Coverage on new or changed code meets the project threshold (default 80%).

## Evidence Rule (a tick is not evidence)

Record the actual command, its exit status, and the real summary line — for example `47 passed, 0 failed`, `coverage: 86%`, `0 problems`. Never write "PASS", "looks right", or "✓" without the underlying output behind it.

## If a Check Cannot Run

Missing dependency, denied install, no database, no network, etc.:

- STOP. Record it as a BLOCKER in the gate report and leave the task BLOCKED or PENDING.
- Never mark a task done, and never state that a suite passed, when it did not execute.

This is the single most important rule. The most common silent failure is "tests written, deps not installed, suite never ran, task marked done." That is a blocked task, not a done task.

## Honesty Rules

- Do not skip, xfail, comment out, or weaken a failing test to make the gate green.
- Do not lower the coverage threshold to pass.
- The only valid moves are: fix the code, or report the blocker.

## Where This Is Enforced (two layers)

1. Agent self-check — the coding agent runs these checks before handing off and fills the gate report (see `prompts/_validate.md`). Catches failures early, while context is fresh.
2. Durable backstop — the same checks run in CI and block merge regardless of which tool or person wrote the code (see the quality-gate fix). CI is the source of truth; the agent self-check only catches failures sooner.

Both layers run the same commands. An agent cannot talk its way past the CI layer — that is the point.

## Portability

This file is plain markdown and tool-neutral. Each AI tool loads it through a thin adapter that only points here — never copy the rules into the adapter:

- Claude Code — listed in `AGENTS.md` as always-loaded; referenced from `CLAUDE.md`.
- Cursor — `.cursor/rules/validation-gate.mdc` (`alwaysApply: true`) points here.
- Windsurf — `.windsurf/rules/validation-gate.md` (`trigger: always_on`) points here.

Keep this file as the single source of truth. If the rule changes, change it here; the adapters keep pointing.
