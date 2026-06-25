# Screen → Component Map

Extracted once from the approved design (Part A). Frontend tasks read this to know which shared components a screen uses and where its approved component lives.

- Source design repo: <path / repo>
- Shared library: `<frontend repo>/src/components/`
- Generated: <YYYY-MM-DD>

| Screen | Ticket(s) | Approved component (path) | Shared components used | New components needed |
|--------|-----------|---------------------------|------------------------|------------------------|
| Ranked results | DS-07-1 | `design/approved/screens/ResultsTable.tsx` | Table, Badge, Button, EmptyState | ResultsToolbar |
| Upload | DS-02-1 | `design/approved/screens/UploadArea.tsx` | Dropzone, Button, Banner | — |

> "New components needed" are organisms specific to one screen — built under the feature, not the shared library.
