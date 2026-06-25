# Prompts — task execution wrappers

Short, per-task execution prompts generated from the Jira CSV. Each wrapper is a thin pointer to its
ticket; the full source of truth for every task lives in `docs/tickets/<ID>.md`.

## Source

- **Source CSV:** `PropConnect-Tumi/raw_csv/propconnect_global_jira.csv` (the only Jira CSV found under `raw_csv/`).

## Generation summary

- **Task prompts generated:** 59 (one per Jira `Task` row).
- **CSV row counts:** 19 Epics, 56 Stories, 59 Tasks.
- **Skipped rows:** none (Epic and Story rows are intentionally not turned into prompt files).
- **Malformed rows:** none. Every Task row had an Issue ID, a Summary, a resolvable parent Story, and a
  `Reference:` value matching its Issue ID.

## Naming convention

- One `.md` file per Task row. **Filename = the task reference ID** (the `Reference:` value, which equals the
  Jira Issue ID), e.g. `PC-1-1-1.md`. This matches the ticket filename in `docs/tickets/`.
- No `_BE` / `_FE` split — each prompt is a single **combined backend + frontend** wrapper.
- Files prefixed with `_` (e.g. `_validate.md`, `_reconcile-fields.md`, `_inject-ui-spec.md`) are the shared
  workflow wrappers, not task prompts, and are left untouched by this generator.

## What a prompt contains

Each prompt names the agent files to read, identifies the combined feature task and its parent story, and
points to `docs/tickets/<ID>.md` as the authoritative source for epic context, story behaviour, acceptance
criteria, Gherkin, backend/frontend requirements, validations, affected areas, dependencies, and delivery
expectations. Prompts deliberately do **not** copy the full Epic/Story/Task descriptions — that detail lives
in the ticket.
