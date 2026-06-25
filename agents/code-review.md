# Fresh-Eyes Code Review

Tool-neutral standard. Applies to Claude Code (as a subagent), Cursor, or Windsurf (as a separate review session).

The single most important rule: **the reviewer must not be the builder.** The model that wrote the code reliably passes its own work while missing real defects. This pass runs with fresh eyes, in a separate context, told to *hunt for problems* — not to confirm the code is fine.

## Where it sits

Between the machine gate and the human gate:

`BUILD → VALIDATE (Fix #1) → REVIEW (this) → HUMAN GATE (Fix #4) → merge`

The machine catches what is mechanically checkable; this review catches logic, design, security, and requirement defects the machine cannot see and the builder did not notice. Its Blocker/Major findings are fixed **before** a human is asked to judge — so the human spends judgment on feel and fit, not on hunting bugs.

## Run it in a separate context

- Claude Code — run as the `code-review` subagent (`.claude/agents/code-review.md`). Subagents have their own isolated context, so the reviewer genuinely has not seen the build reasoning.
- Cursor / Windsurf — run the review in a **new chat / session** (ideally a different model) using `prompts/_review.md`. Do not review in the same session that wrote the code.

## What the reviewer reads

- `docs/tickets/<ID>.md` — acceptance criteria, Gherkin, scope.
- The diff for the task.
- `agents/*` — the standards the code must follow.
- `docs/gates/<ID>.md` — the validation evidence (confirm it is real, not claimed).

## Review questions — answerable, with evidence (a tick is not a finding)

Answer each with specific evidence — a `file:line`, an actual value, the test name — never a bare "yes/looks good". For each problem, give severity + location + why.

1. Requirements — does every acceptance scenario have a test that *actually exercises* it (real assertions, not a test that passes trivially)? Is anything in the ticket missing?
2. Correctness — obvious logic bugs, wrong conditionals, off-by-one, unhandled empty/error/edge paths, async paths with no failure handling?
3. Scope — anything implemented beyond the approved ticket? Any silent scope added?
4. Architecture — layering violations (router doing DB or business logic; application doing raw DB), atomic-design violations, raw SQL outside the domain layer, duplicated logic?
5. Security (`delivery.md`) — authorization enforced on every protected endpoint? Inputs validated/sanitized server-side? Any secret in code? PII/PHI in logs? Upload/CSV safety (formula-injection, type/size) where relevant?
6. Traceability — US → FR → ticket → test chain intact? Any untraceable code?
7. Honest tests — any skipped / xfail / commented / over-mocked test that passes without asserting real behaviour? Coverage meaningful, not gamed?
8. Data & migrations — additive/reversible? No destructive or non-idempotent migration? Indexes on the columns actually filtered/joined?
9. Consistency — matches existing patterns and the design tokens/components; no drift, no copy-paste divergence?

## Severity and the must-fix policy

- **Blocker** — security hole, data loss/corruption risk, a failing or missing acceptance scenario, or broken core flow. Must fix before the human gate.
- **Major** — real bug, layering/security smell with likely impact, untested critical branch. Must fix before the human gate.
- **Minor** — limited-impact issue, readability, small inconsistency. Fix or log.
- **Nit** — style/preference. Optional.

Blocker and Major findings block the handoff to the human gate; they go back to BUILD, get fixed, and the task is re-validated and re-reviewed.

## Output

A review report (`docs/reviews/<ID>.md`) listing findings by severity with evidence, or an explicit "no Blocker/Major findings — here is what I inspected (A, B, C) and how". Never output a bare "PASS". The reviewer does not edit code and does not approve — it reports; the builder fixes; the human gate decides.

## Portability

Single source of truth = this file. Adapters only point here:
- Claude Code — `.claude/agents/code-review.md` (isolated subagent).
- Cursor — `.cursor/rules/code-review.mdc` (invoked in a separate review chat).
- Windsurf — `.windsurf/rules/code-review.md` (invoked in a separate review session).
