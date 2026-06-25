> ⚡ **LITE MODE — temporary (2-day sprint).** Git flow & CI are removed from this kit copy.
> Ignore every PR / CI / branch-protection / remote step below. After `make verify` is green and the review
> is done, **commit straight to `main` by hand**. You may also skip the coverage matrix, audit log, metrics,
> the formal G4 file, the standalone Gherkin suite, and visual baselines. KEEP: tests green, reused UI,
> field-reconcile, and review on risky code. Full how-to: **LITE-MODE.md**.

# Citrusbug AI Development Kit

This is the **actual dev kit** — copy these files into your project. Tool-neutral (Claude Code · Cursor · Windsurf), free (no paid services).

## Install (short version)

1. Copy the contents of this `kit/` folder into the project root.
   - `github/workflows/*` + `github/PULL_REQUEST_TEMPLATE.md` → the repo's `.github/`
   - `tests/visual/*` → the frontend repo's `tests/`
   - In `CLAUDE.md` / `AGENTS.md`, fill `<BACKEND_REPO>` / `<FRONTEND_REPO>`.
2. Install the adapter for your tool:
   - Claude Code → `adapters/claude-code/code-review.subagent.md` to `.claude/agents/code-review.md`
   - Cursor → `adapters/cursor/.cursor/rules/*`
   - Windsurf → `adapters/windsurf/.windsurf/rules/*`
3. `make setup` (in `setup/`) so dependencies are installed and tests can run.
4. Turn on GitHub branch protection: require the CI checks + a review.

Full walkthrough: open **`guides/AI-DEV-KIT-GUIDE.html`** (tab ① Onboarding to learn it, tab ② Operating Guide to look things up).

**To actually run a project, follow `RUNBOOK.md`** — one linear list of numbered steps from empty folder to shipping. Start there.

## What's here

```
kit/
├── CLAUDE.md  AGENTS.md     root entry + routing
├── agents/                  16 engineering standards (11 gate/verification + tech-stack·backend·frontend·delivery·universal)
├── prompts/                 15 execution wrappers / procedures (incl. _scaffold-repos)
├── docs/                    templates: gates, reviews, traceability, design, qa, metrics, audit
├── design/index/            screen-fields + component-map templates
├── features/                Gherkin suite (example + README)
├── setup/                   make setup / verify  (step zero)
├── github/                  CI workflows (quality + security + visual) + PR template
├── tests/visual/            Playwright visual-regression example
├── adapters/                Claude Code subagent · .cursor/rules · .windsurf/rules
└── guides/                  the HTML guides (read these first)
```

## The per-task loop

`ticket-QA → build → validate → fresh-eyes review → CI gate → human gate → merge` — with traceability, the Gherkin suite, accuracy metrics, and the audit log running alongside. The frontend reuses approved React+Tailwind components (it never invents UI), and the built screen is visually checked against the approved design.

> Build/planning records and the per-fix "why" docs are intentionally kept out of here — they live in the sibling `_internal-logs/` folder so they don't clutter day-to-day development.
