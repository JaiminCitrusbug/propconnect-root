# _ticket-qa — QA the generated tickets before they become the source of truth

Tool-neutral. Run after CSV-to-Tickets (and CSV-to-Prompts), **before any implementation**. Tickets are what the code reads from — noise here becomes bugs downstream. Ideally run in a fresh context (a subagent or new session) so it reads the tickets cold.

Read:
- `docs/tickets/*`
- `prompts/*`
- the CSV-to-Tickets format spec, if available.

Check each ticket for:
1. Encoding / format noise — stray glyphs (e.g. a literal `?` where an em-dash or arrow belonged), mojibake, broken bullet runs, run-on lines.
2. Garbled or dropped words — grammatically broken requirement lines (e.g. "the backend must robust CSV parsing" — missing a verb).
3. Missing required sections — Story Fields, Story Description, Gherkin, Epic context, Task Description, Acceptance Criteria, BE/FE Requirements, DOD. Flag any that are empty where content is expected. (A UI placeholder may be intentionally empty — note it, don't flag it as an error.)
4. Reference integrity — every ticket has a Reference ID that matches its filename and has a matching prompt file; parent Epic/Story IDs resolve.
5. Acceptance criteria present and testable — each scenario has Given/When/Then and is concrete enough to write a test from.
6. Internal contradictions — e.g. the API contract and the validations disagree; a field is required in one place and optional in another.

Do NOT:
- Rewrite requirements or invent content. You report; a human (BA) fixes the source ticket or re-generates it.
- Phrase a fix as an edit — phrase it as a question ("Should 'must robust' read 'must implement robust'?").

Output: `docs/traceability/TICKET_QA_REPORT.md` (template provided) — each finding with file, issue, severity, and a suggested-fix question.

Report back: tickets scanned, findings by severity, and whether any are Blocker (must fix before implementation starts).
