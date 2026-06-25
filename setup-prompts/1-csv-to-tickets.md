# Generator 1 — CSV → Tickets

Run this FIRST (before prompts and before bootstrapping). Paste it to your AI tool in the workspace root.

---

Generate task-scoped ticket documents from the Jira CSV.

This is a CSV-to-ticket-docs conversion task only. Do not implement code. Do not inspect backend or frontend source files. Do not read agent files. Do not create prompt files. Do not update STATE.md, Graphify, or any workflow file. Only read `raw_csv/` and generate/update `docs/tickets/`.

Input rule:
- Find the Jira CSV inside `raw_csv/`.
- If there is one CSV, use it. If several, use the newest modified one and report which. If none, stop and report.

Output rule:
- Create `docs/tickets/` if missing.
- Generate one `.md` ticket file for every Jira **Task** row. Filename = the task reference ID (e.g. `DS-01-1.md`).
- Do not create `_BE` or `_FE` files. Do not split frontend/backend. Do not delete unrelated existing ticket files.

Jira hierarchy:
- Epic rows = module context. Story rows = journey context. Task rows = the execution unit. Each task is a combined backend + frontend feature task.

Ticket file format (use this structure for every file):

```
# <Task Reference ID>

This file is the combined task ticket context for one feature implementation.

## Story Fields
- Issue Type / Issue ID / Parent / Summary / Story Points / Labels / Sprint / Assignee / Components / Fix Version / Status

## Story Description
<cleaned full story description>

## Story Gherkin Test Cases
<concise Gherkin scenarios from the story acceptance criteria>

## Parent Epic Fields
- (same field list as above)

## Parent Epic Description
<cleaned full epic description>

## Task Fields
- (same field list as above)

## Task Description
<cleaned full task description from Jira>
```

Formatting rules:
- Preserve the Jira meaning exactly. Clean obvious CSV formatting noise only. Keep multiline descriptions readable.
- Do not invent missing requirements. Do not add implementation methods, global workflow rules, Graphify rules, STATE.md rules, or git/branch rules.
- Keep the UI placeholder empty if the Jira task has a UI placeholder only.

Reference ID rule:
- Prefer the `Reference:` value in the task description. If none, derive a stable ID from the task summary or hierarchy. Filenames must be filesystem-safe.

Also create/update `docs/tickets/README.md` with: source CSV used, total epics/stories/tasks found, total ticket files generated, naming convention, note that tickets are combined BE+FE docs, and any skipped/malformed rows.

When finished, report: CSV used, counts (epics/stories/tasks), files created under `docs/tickets/`, skipped rows, and any malformed/unclear rows.
