# _reconcile-fields — Part B: backend design-awareness (field reconciliation)

Tool-neutral. Run at the start of a **backend** task, before writing the API. Cheap: it reads the small index, not the full HTML.

Read first:
- `agents/design-handoff.md` — the standard.
- `docs/tickets/<ID>.md` — the feature.
- `DATABASE_SCHEMA.dbml` — the canonical schema.
- `design/index/screen-fields.md` — the data fields the relevant screen(s) show/capture.

Do:
1. For the screen(s) this task serves, reconcile field-by-field:
   - Does every field the screen shows exist in the data model?
   - Will the API return exactly what the screen needs, named consistently?
   - Are there model fields nothing displays, or screen fields with no source?
2. Write `docs/design/field-reconciliation/<ID>.md` (from the template): matched fields, mismatches, and the proposed resolution.
3. For any real mismatch: **log it, raise it for human intervention, and once a human resolves it, update the relevant task data** (the ticket / dbml / SRS as decided). The dbml is canonical — never silently reconcile. A mismatch is either a design fix (back to design) or a dbml/SRS change (BA/SA decision / CR).
4. Only once fields reconcile (or the mismatch is resolved) does the API get built to match.

Do NOT:
- Guess a field into existence, or quietly change the schema to match the screen.
- Proceed past an unresolved Blocker mismatch.

Report back: fields matched, mismatches raised, and whether the task is clear to build or waiting on a human decision.
