---
trigger: manual
---

# Gherkin Suite (invoke for the suite-generation pass)

Follow `agents/gherkin-suite.md` — the single source of truth.

- Generate/refresh the suite with `prompts/_generate-gherkin.md` into `features/`.
- Cover the relevant types per feature (@positive/@negative/@edge/@role/@permission/@validation/@regression, +@security where applicable) — happy-path only is incomplete.
- Tag every scenario with @US-, @FR- (where known), @ticket-, and its type.
- Use the ticket's exact messages/status codes. Derive from tickets/SRS only — flag gaps, never invent behaviour. Produce the .feature spec only; step definitions are a dev/QA task.
