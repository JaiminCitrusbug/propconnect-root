> ⚡ **LITE MODE — temporary (2-day sprint).** Git flow & CI are removed from this kit copy.
> Ignore every PR / CI / branch-protection / remote step below. After `make verify` is green and the review
> is done, **commit straight to `main` by hand**. You may also skip the coverage matrix, audit log, metrics,
> the formal G4 file, the standalone Gherkin suite, and visual baselines. KEEP: tests green, reused UI,
> field-reconcile, and review on risky code. Full how-to: **LITE-MODE.md**.

# THE RUNBOOK — do these steps in order

One linear path from empty folder to shipping features. Do them top to bottom. Each step says exactly what to run.

**You are here:** root folder created, kit files copied in, Jira CSV in `raw_csv/`, tickets/prompts not generated yet. → **Start at Step 4.**

---

## The folder layout (set this up once)

```
my-project/                 ← workspace root (open this in your AI tool)
├── raw_csv/                ← your Jira CSV goes here
├── (kit files you copied: CLAUDE.md, AGENTS.md, agents/, prompts/, docs/, design/, features/, setup/, setup-prompts/)
├── my-project-DESIGN/      ← approved UI (you create this repo)
├── my-project-BE/          ← backend repo (you create this)
└── my-project-FE/          ← frontend repo (you create this)
```

---

# PHASE 1 — SETUP  (do once)

### Step 1 — Create the three repos
Create empty repos at the root: `my-project-DESIGN`, `my-project-BE`, `my-project-FE`. (You said you'll set these up.)
**Done when:** the three folders exist next to the kit files.

### Step 2 — Put the Jira CSV in `raw_csv/`
**Done when:** one `.csv` is in `raw_csv/`. ✅ (you've done this)

### Step 3 — Copy the kit files into the root
**Done when:** `agents/`, `docs/`, `setup/`, `setup-prompts/`, `CLAUDE.md`, `AGENTS.md` are in the root. ✅ (you've done this)

### Step 4 — Generate the tickets  ▶ START HERE
Open your AI tool in the root and paste the file:
```
setup-prompts/1-csv-to-tickets.md
```
**Done when:** `docs/tickets/` has one `.md` per task.

### Step 5 — Generate the prompts
Paste the file:
```
setup-prompts/2-csv-to-prompts.md
```
**Done when:** `prompts/` has one short wrapper per task.

### Step 6 — Bootstrap the root
Paste the file:
```
setup-prompts/3-bootstrap.md
```
**Done when:** `EXECUTION_ORDER.md`, `STATE.md`, `WORK_GRAPH.md` exist and your hardened `CLAUDE.md`/`AGENTS.md` are untouched.

### Step 7 — Place the approved UI design (in the DESIGN repo)
Put three things in `my-project-DESIGN/`:
- **The theme** → `theme/tailwind.theme.ts` — one file with all colours/fonts/spacing. This is the only place tokens are defined.
- **The approved screens** → `approved/screens/*.tsx` — each a React component that takes data as props and returns markup (no API calls, no logic). Add a top comment tagging its ticket, e.g. `// Ticket: DS-07-1`.
- **Point the frontend at the theme** → in `my-project-FE/tailwind.config.ts`:
  ```ts
  import { theme } from "../my-project-DESIGN/theme/tailwind.theme";
  export default { content: ["./src/**/*.{ts,tsx}"], theme: { extend: theme } };
  ```
**Done when:** the theme + approved screens are in the DESIGN repo and the FE config imports the theme.
(If your design is HTML+CSS not React, that's fine — Step 10 converts it once.)

### Step 8 — Wire the repos
In **each** of BE and FE: copy `github/workflows/*` → `.github/workflows/`, and `github/PULL_REQUEST_TEMPLATE.md` → `.github/`. Copy `tests/visual/*` → the FE's `tests/`.
Install your tool's adapter (Claude Code subagent / Cursor / Windsurf — from `adapters/`).
Run step zero so tests can run:
```
cd setup && make setup
```
Then turn on **GitHub branch protection**: require the CI checks + a review before merge.
**Done when:** `make setup` finishes clean and branch protection is on.

---

# PHASE 2 — HANDOFF  (do once, before any code)

### Step 9 — QA the tickets
Paste:
```
prompts/_ticket-qa.md
```
Fix any Blocker findings in the source ticket (a human/BA does the fix).
**Done when:** no open Blocker findings.

### Step 10 — Import the design system
Paste:
```
prompts/_import-design-tokens.md
```
This imports the theme into the FE, builds the shared components once, and creates the field/component indexes. (Legacy HTML+CSS screens are converted here, once.)
**Done when:** `my-project-FE/src/components/` has the shared components and `design/index/` has the two index files.

### Step 11 — Generate the Gherkin test suite
Paste:
```
prompts/_generate-gherkin.md
```
**Done when:** `features/` has scenarios for each ticket.

### Step 12 — G4 sign-off (human)
Tech Lead + QA Lead confirm tickets, data model, Gherkin, and design are ready.
**Done when:** both have signed. **Do not code before this.**

---

# PHASE 3 — BUILD EACH FEATURE  (repeat per task)

Pick the next task from `EXECUTION_ORDER.md` and open its prompt in `prompts/<TASK_ID>.md`. The prompt walks the AI through the rest, but here is the loop:

### Step 13 — Backend: reconcile fields, then build
The task prompt runs `prompts/_reconcile-fields.md` first (checks the screen's fields against the database). If a field mismatches, it's logged and raised to a human — resolve it, then build the API.
**Done when:** fields reconcile and the API is implemented with tests.

### Step 14 — Validate the backend
```
cd setup && make verify
```
Record the real output in `docs/gates/<TASK_ID>.md`. Red or can't-run = not done.
**Done when:** all checks green with pasted evidence.

### Step 15 — Fresh-eyes review (backend)
Run the review in a **separate** session (Claude Code: the `code-review` subagent; Cursor/Windsurf: a new chat). Fix Blocker/Major.
**Done when:** `docs/reviews/<TASK_ID>.md` has no open Blocker/Major.

### Step 16 — Frontend: componentize the approved screen
The task prompt runs `prompts/_inject-ui-spec.md` — it reuses the approved component and adds only the delta (states, API wiring, interactions). It never invents UI.
**Done when:** the screen is built from the approved component.

### Step 17 — Visual check
Paste:
```
prompts/_visual-check.md
```
It screenshots the built screen and compares it to the approved one. A difference = fix the build.
**Done when:** the built screen matches the approved design.

### Step 18 — Validate + review the frontend
Same as Steps 14–15 for the FE.

### Step 19 — PR → CI → human gate → merge
Open a pull request. CI runs everything and blocks merge if anything fails. A reviewer who is **not the author** approves. Merge only when **CI green AND approved**.
**Done when:** merged. Then go back to Step 13 for the next task.

---

# PHASE 4 — RELEASE  (when the features are done)

### Step 20 — QA phase
Paste:
```
prompts/_qa-run.md
```
**Done when:** the four QA artifacts exist (checklist, defect log, regression impact, release readiness).

### Step 21 — Measure + go/no-go
Paste:
```
prompts/_compute-metrics.md
```
QA Lead + Tech Lead make the go/no-go call on the release-readiness report.
**Done when:** a human records GO or NO-GO.

---

## If you only remember one thing per phase
- **Setup:** Steps 4 → 5 → 6 (tickets, prompts, bootstrap), then place the design (Step 7).
- **Handoff:** ticket-QA → import design → Gherkin → G4.
- **Each feature:** build → validate → review → CI → human gate → merge.
- **Release:** QA phase → metrics → go/no-go.

Need more depth on any step? `guides/AI-DEV-KIT-GUIDE.html` (tab ① Onboarding) explains the *why* behind each one.
