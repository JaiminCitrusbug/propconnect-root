# Ticket Documents

Task-scoped ticket documents generated from the Jira CSV export. Each file is the
combined task context (backend + frontend) for one feature implementation.

## Source

- **Source CSV:** `raw_csv/propconnect_global_jira.csv` (the only CSV present; UTF-8 encoded).

## Counts found in the CSV

| Issue Type | Count |
|------------|-------|
| Epics      | 19    |
| Stories    | 56    |
| Tasks      | 59    |

- **Ticket files generated:** 59 (one per Task row).

## Naming convention

- One `.md` file per Jira **Task** row.
- Filename = the task **Reference ID**, taken from the `Reference:` value in each task
  description (which matches the task's Issue ID for every row), e.g. `PC-1-1-1.md`.
- Files are **not** split into `_BE` / `_FE`; each ticket is a single combined
  backend + frontend document.

## File structure

Each ticket contains, in order:

1. `## Story Fields` — the parent Story's Jira fields.
2. `## Story Description` — the parent Story's full description.
3. `## Story Gherkin Test Cases` — concise Gherkin scenarios derived from the Story's
   Acceptance Criteria (no requirements invented; each scenario maps to a stated criterion).
4. `## Parent Epic Fields` — the grandparent Epic's Jira fields.
5. `## Parent Epic Description` — the grandparent Epic's full description.
6. `## Task Fields` — the Task's Jira fields.
7. `## Task Description` — the Task's full description, verbatim.

Jira hierarchy used: **Epic** (module context) → **Story** (journey context) →
**Task** (execution unit). Each task's parent is its Story; each Story's parent is its Epic.

## Notes

- **UI placeholders kept empty.** Every task description contains a `UI - Placeholder:`
  section with no content in Jira; these are preserved as empty per the generation rule.
- **Stories with more than one task** (so the same Story context appears in multiple ticket
  files): `US-1-3` (2), `US-18-2` (2), `US-19-1` (2). This accounts for 59 tasks across 56 stories.
- Every Story links to a valid Task and every Story/Task links to a valid parent, so all 59
  tasks produced a ticket.

## Skipped / malformed rows

- **Skipped rows:** none.
- **Malformed / unclear rows:** none. All rows parsed cleanly; every Task has a `Reference:`
  ID matching its Issue ID, a resolvable parent Story, and a resolvable grandparent Epic.
  No duplicate Issue IDs were found.
