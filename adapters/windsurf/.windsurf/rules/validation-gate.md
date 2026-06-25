---
trigger: always_on
---

# Validation Gate (always on)

Follow `agents/validation-gate.md` for every task — it is the single source of truth; this rule only enforces it.

A task is done only when lint, type-check, tests (every layer touched), build, and coverage have actually run and passed, with the real output recorded in `docs/gates/<TASK_ID>.md` (template: `docs/gates/_GATE_REPORT_TEMPLATE.md`).

If a check cannot run (missing dependency, denied install, no DB): STOP, record a BLOCKER, leave the task BLOCKED. Never claim a suite passed when it did not execute. Never skip, xfail, or weaken a test, and never lower the coverage threshold, to pass.
