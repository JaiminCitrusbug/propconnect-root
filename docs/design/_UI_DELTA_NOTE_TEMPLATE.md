<!-- Replaces the "UI - Placeholder:" block once the screen's approved component is reused.
     Short by design: the approved component carries layout/look; this note carries ONLY the delta. -->

## UI (from approved component + delta)

- Approved component: `<design repo path>` — approved <date>
- Shared components used: <Table, Badge, …>  ·  Maps to: US <id> · ticket <TASK_ID>

States to add (the static design doesn't include these):
- Loading: <…>
- Empty: <…>
- Error: <…>
- Success: <…>

API wiring: <endpoint(s) + the reconciled fields it binds to>
Interaction logic: <sort / filter / submit / navigation behaviour>
Accessibility deltas (beyond what the component already has): <focus order, live region, etc.>

> Visual + layout come from the approved component (do not re-describe them). Functional wiring above is built and verified under this ticket's acceptance criteria, the gates, and the visual check (Fix #11).
