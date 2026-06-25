---
trigger: manual
---

# Document Control & Audit Log (invoke after meaningful actions and per release)

Follow `agents/document-control.md` — the single source of truth.

- Put the doc-control header (`docs/audit/_DOC_CONTROL_HEADER.md`) on every generated artifact.
- After each meaningful action, append a sourced, timestamped row to `docs/audit/AUDIT_LOG.md` with `prompts/_update-audit-log.md`.
- Assemble from existing gate/review/manifest/metrics files — don't duplicate their content. Keep rejections and regenerations; the log is append-only.
