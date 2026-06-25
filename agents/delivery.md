# Delivery Standard (security, logging, NFR, release)

Tool-neutral standard, always loaded. The cross-cutting rules every task must satisfy regardless of layer. Versions in `agents/tech-stack.md`; testing/git in `agents/universal.md`.

## Security (non-negotiable)

- **Authentication & authorization on every protected operation.** Enforce server-side via a shared dependency; reuse it. UI role-gating is for UX only, never the security boundary.
- **Validate and bound all input.** Type, presence, range, and **size** limits. Reject oversized uploads with the right status (e.g. `413`) before processing; reject malformed payloads with `422` and the error contract.
- **No secrets in code or client.** Secrets come from env/secret store; `gitleaks` blocks committed secrets in CI.
- **No injection.** Parameterized queries only; sanitize anything rendered or executed (incl. CSV formula-injection on import/export).
- **Audit sensitive actions** — logins, denials, admin actions, downloads — with actor, action, and outcome. Denied access is logged, not silent.
- **Stable error contract.** One code + message per error condition; never leak stack traces or internals to the client.

## Logging & observability

- Structured logs (level, request id, actor where known). No PII or secrets in logs.
- Log the decision points a reviewer or on-call would need: auth outcome, validation failures, external-call failures.

## Non-functional

- Respect the project's performance and pagination expectations from the SRS; don't load unbounded result sets.
- Handle the failure path explicitly (timeouts, empty, partial) — the four UI states map to real backend states.

## Release rules

- **CI must be green before a task is done.** The validation gate (`agents/validation-gate.md`) is the local layer; the CI quality gate (`agents/quality-gate.md`) is the durable backstop and **blocks merge**. "Green locally" must equal "green in CI" — same commands.
- **A PR merges only when CI is green AND a human (non-author) approved** (`agents/human-gate.md`). The AI never self-approves; human review overrides AI output.
- **No build before G4.** Per-task implementation does not start until the handoff G4 sign-off is recorded Approved (`docs/gates/G4_SIGNOFF.md`).
- Every generated artifact carries a document-control header and meaningful actions are appended to `docs/audit/AUDIT_LOG.md` (`agents/document-control.md`).
