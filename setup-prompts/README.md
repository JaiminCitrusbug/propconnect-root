# Setup prompts — run these in order to start a project

These three generators take you from "Jira CSV in `raw_csv/`" to "ready to develop." Run each in your AI tool, in the workspace root, in this order:

1. **`1-csv-to-tickets.md`** → creates `docs/tickets/` (the source of truth per task).
2. **`2-csv-to-prompts.md`** → creates `prompts/` (short execution wrappers per task).
3. **`3-bootstrap.md`** → creates the root control files (`EXECUTION_ORDER`, `STATE`, `WORK_GRAPH`) + the project map, preserving the kit's hardened `CLAUDE.md`/`AGENTS.md`.

Prerequisite: the Jira CSV is in `raw_csv/`, and the kit files are copied into the root (agents/, prompts/ wrappers come from generator 2, docs/, etc.).

After these three, you do NOT need them again — `docs/tickets/` is the source of truth and `raw_csv/` becomes archival.

Then continue with the runbook (`../STEP-BY-STEP-RUNBOOK.md`): create the DESIGN/BE/FE repos → wire CI + adapters + `make setup` + branch protection → Phase 3 handoff (ticket-QA → import design system → generate Gherkin → G4) → per-task development.

> These match the generator prompts in the original SOP. If your team's SOP versions differ, prefer the SOP's — these are provided so the kit is self-sufficient.
