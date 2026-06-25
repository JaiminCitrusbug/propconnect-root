# Field Reconciliation — <TASK_ID>

- Date: <YYYY-MM-DD>  ·  Screen(s): <name>  ·  Source: screen-fields index + DATABASE_SCHEMA.dbml + ticket

## Matched (no action)

| Screen field | Data model column | API returns it? |
|--------------|-------------------|-----------------|
| Patient name | `patient_records.display_name` | yes |

## Mismatches (raise for human intervention)

| # | Screen field | Issue | Proposed resolution | Decision (human) | Task data updated |
|---|--------------|-------|---------------------|------------------|-------------------|
| 1 | Insurance status | shown on screen, no column in dbml | add `insurance_status` to model (CR) OR remove from screen (design fix) | <pending> | <ticket/dbml/SRS updated when resolved> |

## Status

- Clear to build the API? **yes / no — waiting on human decision for the mismatches above**

> The dbml is canonical. A mismatch is never silently reconciled — it is logged here, raised to a human, and the relevant task data (ticket / dbml / SRS) is updated once a decision is made.
