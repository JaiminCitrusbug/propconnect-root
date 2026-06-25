# Human Gate (G4 — review before merge)

Tool-neutral standard. Applies to Claude Code, Cursor, Windsurf, or a human author.

The validation gate (machine checks, Fix #1) is the **precondition**. This is the **human judgment** call that follows it. Two hard principles: **an AI may never approve its own work**, and **human review overrides AI output, always.**

## When it fires

Only after the validation gate is GREEN — all machine checks passed and `docs/gates/{TASK_ID}.md` is filled with real evidence. Never spend human review on red or blocked work; send it back to BUILD first.

## Who reviews

- Per feature task: at least one human engineer who is **not the author** (peer or Tech Lead). Backend-heavy change → a backend reviewer; security-touching change → include a security-aware reviewer.
- Bundle / boundary / release gate (the full G4): **Tech Lead + QA Lead co-sign.**
- The author may not approve their own task. The AI may never set Approved.

## What the reviewer judges (not re-running machines)

1. Requirements fit — does it actually satisfy the ticket's acceptance criteria and Gherkin scenarios? The machine ran the tests; the human judges the tests test the right thing.
2. Scope — nothing implemented beyond the approved ticket; no silently added scope; any doubt raised as a change request.
3. Standards — follows the agent rules (layering, atomic design, API/DB rules); no obvious smell or shortcut.
4. Security — `delivery.md` items honoured where relevant (authorization, input validation, no secrets, no PII in logs, upload safety).
5. Traceability — US → FR → ticket → test chain present; every acceptance scenario maps to a passing test in the gate report.
6. Honest tests — not gamed: no skipped / xfail / weakened / commented tests; coverage not lowered to pass.
7. Gate report — complete, real evidence, no open blockers.

## The four states (record exactly one)

- **Approved** — advance / merge.
- **Conditional** — advance only after the listed edits are made; the reviewer re-checks just those edits, not a full re-review.
- **Rejected** — loop back to BUILD; reasons listed.
- **Pending** — awaiting review. Default until a human signs. No merge on Pending.

## Recording

Append the Human Gate section to `docs/gates/{TASK_ID}.md` (template: `docs/gates/_HUMAN_GATE_SECTION.md`): reviewer name, role, date, state, notes. `STATE.md` reflects the task's gate state. No task merges on AI sign-off or on Pending.

## Override

If the human and the AI disagree, the human decides. A Rejected or Conditional outcome is not negotiable by the agent — it fixes and resubmits.

## Portability

Single source of truth = this file. Thin adapters only point here:
- Claude Code — listed in `AGENTS.md`; referenced from `CLAUDE.md`.
- Cursor — `.cursor/rules/human-gate.mdc` (`alwaysApply: true`).
- Windsurf — `.windsurf/rules/human-gate.md` (`trigger: always_on`).
