# Design Handoff Manifest (G3 convergence record)

- Token source: <file / version> — approved <YYYY-MM-DD>
- Component inventory: <file / link>
- Last updated: <YYYY-MM-DD>

## Screen → Ticket map

| Approved screen | Maps to US | Ticket(s) | UI spec injected? | Convergence | Notes / discrepancies |
|-----------------|-----------|-----------|-------------------|-------------|------------------------|
| <screen> | <US ID> | <TASK_ID> | yes / no | converged / open | <e.g. "screen shows 'insurance status' field not in SRS data model — resolve at G3"> |

Convergence:
- **converged** — design, SRS, user story, and ticket all agree.
- **open** — a discrepancy to resolve at G3 *before* development.

## Uncovered (needs design, do not invent)

| Ticket needing UI | User story | Status |
|-------------------|-----------|--------|
| <TASK_ID> | <US ID> | no approved screen — send back to design phase |

> No ticket gets a UI spec from a draft or a generic default. Uncovered tickets wait for an approved screen.
