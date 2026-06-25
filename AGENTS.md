> ⚡ **LITE MODE — temporary (2-day sprint).** Git flow & CI are removed from this kit copy.
> Ignore every PR / CI / branch-protection / remote step below. After `make verify` is green and the review
> is done, **commit straight to `main` by hand**. You may also skip the coverage matrix, audit log, metrics,
> the formal G4 file, the standalone Gherkin suite, and visual baselines. KEEP: tests green, reused UI,
> field-reconcile, and review on risky code. Full how-to: **LITE-MODE.md**.

# AGENTS.md

Routing guide for the agent rule files used during AI-assisted development.

> Updated for the full dev-kit (Fixes #0–#10). Tool-neutral: Cursor and Windsurf load the same standards via their adapters under `.cursor/rules/` or `.windsurf/rules/`. The desk is kept clean — only "always loaded" files load on every task; phase passes load when that phase runs.

## Always loaded (every feature task)

- [agents/tech-stack.md](agents/tech-stack.md) - approved versions.
- [agents/delivery.md](agents/delivery.md) - security, logging, NFR, release rules.
- [agents/universal.md](agents/universal.md) - testing, git, code-quality, session discipline.
- [agents/validation-gate.md](agents/validation-gate.md) - Definition of Done: checks must run and pass with evidence. (#1)
- [agents/human-gate.md](agents/human-gate.md) - G4 human review; AI never self-approves. (#4)
- [agents/traceability.md](agents/traceability.md) - US→FR→ticket→Gherkin→test chain + ticket-QA. (#6)
- [agents/document-control.md](agents/document-control.md) - doc-control header on every artifact + audit log. (#10)

## Loaded for the matching half of a combined session

- [agents/backend.md](agents/backend.md) - backend rules.
- [agents/frontend.md](agents/frontend.md) - frontend rules.
- [agents/design-handoff.md](agents/design-handoff.md) - load during frontend work when filling a UI placeholder from an approved screen. (#5)

> **EP-20 Flow-Integration DoD (frontend).** A frontend task is not done until its screen is *reachable*:
> mounted into its approved per-role shell (buyer/seller/agent/agency) at the right nav slot, addressable by
> URL, and guarded on live `/auth/me` + `/kyc/status` (`RequireRole`/`RequireStatus`; canonical table in
> `propconnect-fe/src/lib/auth/routing.ts`). Built-but-orphaned screens are the gap EP-20 closed — don't
> reintroduce them. The router, shells, and guards already exist (`EP-20-FLOW-INTEGRATION-PLAN.md`).

## Run in a separate context (NOT the builder)

- [agents/code-review.md](agents/code-review.md) - fresh-eyes defect review. Claude Code: `code-review` subagent. Cursor/Windsurf: a new review chat/session. (#2)

## Design integration (Fix #5 v2 — runs at handoff + per task)

- [agents/design-handoff.md](agents/design-handoff.md) - reuse approved React+Tailwind components on the shared theme. Part A `_import-design-tokens` (once: theme + shared library + indexes); Part B `_reconcile-fields` (backend: fields vs dbml → log/human/update); Part C `_inject-ui-spec` (frontend: componentize + delta).
- [agents/visual-fidelity.md](agents/visual-fidelity.md) - built screen vs approved screen (Playwright visual-regression). Per task `_visual-check`; enforced as a CI job. (#11)

## Phase passes (invoke when that phase runs, not on every task)

- [agents/gherkin-suite.md](agents/gherkin-suite.md) - generate the standalone `.feature` suite at Phase-3 handoff. (#7)
- [agents/qa-phase.md](agents/qa-phase.md) - the QA pass + release readiness, per release candidate. (#9)
- [agents/accuracy-metrics.md](agents/accuracy-metrics.md) - the §24 metrics rollup, per sprint/pilot/release. (#8)

## Enforced server-side (nothing to load)

- CI quality gate (#3) - runs on every pull request and blocks merge. Tool-agnostic by nature.

## The per-task gate & review flow

```
ticket-QA (before build) → BUILD (UI from approved screens only)
  → VALIDATE (#1, run the checks) → REVIEW (#2, fresh eyes, separate context)
  → open PR → CI GATE (#3, incl. visual-regression #11) + HUMAN GATE (#4) → merge
```

Frontend tasks additionally run the design-integration passes: backend reconciles fields first (`_reconcile-fields`), frontend reuses the approved component (`_inject-ui-spec`), then the visual check (`_visual-check`) compares the built screen to the approved one.

- **No feature task starts before G4** — `docs/gates/G4_SIGNOFF.md` must read Approved. If missing/Pending, STOP.
- No task is done until its validation gate passes (`prompts/_validate.md` → `docs/gates/<ID>.md`).
- After green, run the fresh-eyes review (`prompts/_review.md` → `docs/reviews/<ID>.md`); fix Blocker/Major first.
- A PR merges only when CI is green AND a human approved. The AI never self-approves.
- At merge, update the coverage matrix and append the audit log — required, not optional. Every task traces US→FR→ticket→test.
- `STATE.md` is one current snapshot (overwrite, never append); keep `WORK_GRAPH.md` in sync as blockers resolve.

## Repo-specific sessions & per-task routing

- Backend work in `propconnect-BE/` follows `agents/backend.md`; frontend in `propconnect-FE/` follows `agents/frontend.md`; combined sessions run backend-first.
- Each task's prompt under `prompts/` names the agent files to read; the ticket under `docs/tickets/` carries the full content. The gate, review, traceability, and document-control standards apply to every task regardless of which prompt invoked it.
