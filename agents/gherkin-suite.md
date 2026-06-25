# Gherkin Test Suite

Tool-neutral standard. Produces the standalone, runnable Gherkin suite that QA runs and the coverage matrix maps against — the Phase-3 artifact ADLC §12.2 requires, which the dry-run only had embedded inside tickets.

## What it is

A `features/` directory of `.feature` files in Gherkin syntax, derived from the approved tickets, user stories, and SRS FRs. It is both human-readable (QA, BA, client can read it) and automatable (a runner executes it against the code).

## The boundary

- This generator produces the **spec** — the `.feature` files (scenarios + tags).
- The **step definitions** that make them run are implemented during development/QA (e.g. pytest-bdd for the FastAPI backend, Playwright+Cucumber or Vitest for the React frontend).
- The validation gate (Fix #1) runs the suite once steps exist; the coverage matrix (Fix #6) maps each scenario to its test; QA (ADLC §16) executes the suite.

## Coverage types (ADLC §12.2 — every feature gets the relevant ones)

`@positive` · `@negative` · `@edge` · `@role` · `@permission` · `@validation` · `@regression` (and `@security` where a security rule applies).

A feature is not complete if it only has happy-path (`@positive`) scenarios.

## Traceability tags (mandatory on every scenario or feature)

- `@US-<story id>` — the user story.
- `@FR-<id>` — the functional requirement (from SRS, where present).
- `@ticket-<id>` — the Jira/dev ticket.
- plus one or more coverage-type tags above.

This is what lets the coverage matrix verify US→FR→ticket→Gherkin→test with no gaps, and lets QA run a slice (e.g. all `@regression`, or everything for `@ticket-DS-02-2`).

## Structure

- One `.feature` file per module/epic (or per story for large ones), named `features/<MODULE>_<slug>.feature`.
- A `Background` for shared preconditions; `Scenario Outline` + `Examples` for parameterised cases (column mapping, formula-injection chars, etc.).
- `features/README.md` indexes the files with scenario counts by type.

## Rules

- **Derive, don't invent.** Every scenario traces to a ticket acceptance criterion, story Gherkin, or FR. Do not add behaviour the source doesn't define — flag a coverage gap instead.
- **Use the ticket's exact expected messages and contracts** (status codes, error strings) where the ticket states them — the suite is the contract.
- **No orphan scenarios.** Every scenario carries its traceability tags.
- **Flag, don't reconcile.** If a ticket's acceptance criteria are untestable or contradictory, record it (ties to the ticket-QA pass, Fix #6) rather than guessing.

## Portability

Single source of truth = this file. Adapters point here:
- Claude Code — `AGENTS.md` pointer; runs as the main agent or a subagent.
- Cursor — `.cursor/rules/gherkin-suite.mdc`.
- Windsurf — `.windsurf/rules/gherkin-suite.md`.
