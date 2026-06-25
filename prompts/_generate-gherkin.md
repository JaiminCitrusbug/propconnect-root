# _generate-gherkin — Build / refresh the standalone Gherkin suite

Tool-neutral. Run at Phase-3 handoff (once tickets + Gherkin exist) and refresh when a ticket changes or a CR lands. Ideally run in a fresh context so it reads the tickets cold.

Read first:
- `agents/gherkin-suite.md` — the standard (coverage types, tags, structure, rules).
- `docs/tickets/*` — acceptance criteria, story Gherkin, BE/FE requirements, validations, expected messages/contracts.
- the SRS / FR list, if present (for `@FR-` tags).

Do:
1. For each module/epic, create `features/<MODULE>_<slug>.feature`.
2. From each ticket's acceptance criteria and story Gherkin, write scenarios covering the relevant types: `@positive`, `@negative`, `@edge`, `@role`, `@permission`, `@validation`, `@regression` (and `@security` where a security rule applies). Happy-path only is incomplete.
3. Tag every scenario (or the feature) with `@US-<id>`, `@FR-<id>` (where known), `@ticket-<id>`, and its coverage type(s).
4. Use `Background` for shared preconditions and `Scenario Outline` + `Examples` for parameterised cases. Use the ticket's exact expected messages, status codes, and contracts.
5. Write `features/README.md`: files generated, scenario counts by type, and any coverage gaps found (acceptance criteria with no testable scenario).

Do NOT:
- Invent behaviour the tickets/SRS do not define — flag a gap instead.
- Write step definitions or run the suite (that is a dev/QA task) — produce the `.feature` spec only.
- Drop traceability tags.

Report back: feature files created, total scenarios, counts by type, and any coverage gaps to resolve.
