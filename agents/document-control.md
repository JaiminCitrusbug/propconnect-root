# Document Control & Audit Log

Tool-neutral standard. Satisfies ADLC §22: every artifact carries document control, and the project keeps an audit log of AI/human actions. Most of this data already exists across the gate, review, human-gate, and manifest files — this standard assembles it consistently rather than inventing new tracking.

## Document-control header (on every generated artifact)

Each artifact (BRD, SOW, SRS, ticket, gate report, review, suite, metrics report, etc.) carries a short header:

- Version · Date · Owner · Reviewer · Approval status · Change summary · Linked source · Related US/FR (where applicable).

Use `docs/audit/_DOC_CONTROL_HEADER.md` as the block. Approval status uses the four gate states: Approved / Conditional / Rejected / Pending.

## The audit log (one running record)

`docs/audit/AUDIT_LOG.md` records, in time order, the events that matter for traceability and accountability:

- AI-generated artifacts (what, when, which tool).
- Human edits (what changed, by whom).
- Review comments / findings (from `docs/reviews/`).
- Approval decisions and the four-state outcome (from gate human sections).
- Rejected outputs and the reason.
- Regeneration events and the reason (e.g. a CR, a failed gate).
- The final accepted version of each artifact.

## Rules

- **Assemble, don't duplicate.** Pull from the existing gate/review/manifest/metrics files; the audit log is the index, not a second copy of their content.
- **Every entry is sourced and timestamped.** Actor (which AI tool or which human), action, artifact, linked US/FR/ticket, reason where one applies.
- **Record rejections and regenerations honestly** — these are the most valuable rows (they show where the process caught problems). Never quietly drop a rejected output.
- **The log is append-only.** Correct a mistake with a new entry, do not erase history.

## Where the data comes from

| Audit event | Source artifact |
|-------------|-----------------|
| AI-generated artifact | the artifact's own doc-control header |
| Validation result | `docs/gates/<ID>.md` (#1) |
| Review findings | `docs/reviews/<ID>.md` (#2) |
| Approval / rejection (4 states) | gate human section (#4) |
| Ticket-QA findings | `docs/traceability/TICKET_QA_REPORT.md` (#6) |
| Design convergence / discrepancies | `docs/design/DESIGN_HANDOFF_MANIFEST.md` (#5) |
| Regeneration reason | the CR / failed-gate note |
| Metrics snapshot | `docs/metrics/` (#8) |

## Portability

Single source of truth = this file. Adapters point here (Claude Code `AGENTS.md`; Cursor/Windsurf rules).
