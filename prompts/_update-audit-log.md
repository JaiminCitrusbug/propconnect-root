# _update-audit-log — Append to / compile the audit log

Tool-neutral. Run after each meaningful action (to append) and per sprint/release (to compile from the artifacts).

Read first:
- `agents/document-control.md` — the standard and the source map.
- `docs/gates/*`, `docs/reviews/*`, `docs/traceability/*`, `docs/design/*`, `docs/metrics/*` — the source artifacts.

Append mode (after a meaningful action):
1. Add one timestamped row to `docs/audit/AUDIT_LOG.md`: actor (AI tool / human), action (generated / edited / reviewed / approved / conditional / rejected / regenerated / accepted), artifact, linked US/FR/ticket, reason (required for rejected / regenerated), result.
2. Ensure the artifact's own doc-control header is current (version, approval status, change summary).

Compile mode (per sprint/release):
1. Walk the source artifacts and ensure every approval, rejection, regeneration, and final-accepted-version is represented in the log.
2. Flag any artifact missing a doc-control header.

Do NOT:
- Duplicate the full content of gate/review files — the log is an index that links to them.
- Erase or rewrite history — corrections are new append-only entries.
- Drop rejected or regenerated entries — those are the most important rows.

Report back: entries added, artifacts missing a doc-control header, and any approval/rejection in the sources not yet logged.
