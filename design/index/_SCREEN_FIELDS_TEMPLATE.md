# Screen → Fields Index

Extracted once from the approved design (Part A). Backend tasks read this — not the full HTML — to reconcile fields. One row per field per screen.

- Source design repo: <path / repo>
- Generated: <YYYY-MM-DD>

## <Screen name> (approved component: `<path>`) → ticket(s): <DS-…>

| Field shown/captured | Type | Shown / Captured | Maps to data model | Notes |
|----------------------|------|------------------|--------------------|-------|
| Patient name | text | shown | `patient_records.display_name` | |
| Phone | text | shown | `patient_records.phone` | |
| Insurance status | badge | shown | ❓ not in model | flag in reconciliation |

> "Maps to data model" = the dbml column, or ❓ if none. ❓ rows become mismatches in `_reconcile-fields`.
