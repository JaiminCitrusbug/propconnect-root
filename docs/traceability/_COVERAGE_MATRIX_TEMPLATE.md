# Coverage Matrix

- Generated: <YYYY-MM-DD>
- Source: docs/tickets/ + SRS FRs + tests + docs/gates/ + docs/reviews/

## Gaps summary (read first)

- Scenarios total: <n>   covered: <n>   uncovered: <n>
- Orphan tests (no traceable scenario/FR): <n>
- FRs with no ticket: <n>
- Rows with red/blocked gate: <n>

> Uncovered scenarios, orphan tests, and unticketed FRs are the action list. A clean matrix has none.

## Matrix

| US | FR | Ticket | Gherkin scenario | Test(s) (file::name) | Gate | Review |
|----|----|--------|------------------|----------------------|------|--------|
| DS-02-2 | FR-00x | DS-02-2 | Skipped row notification | `test_parse.py::test_skipped_count` | green | clear |
| <US> | <FR> | <ID> | <scenario> | <test or "— MISSING">| green/red/pending | clear/changes/pending |

Legend — Gate: green / red / blocked / pending (from `docs/gates/<ID>.md`). Review: clear / changes-required / pending (from `docs/reviews/<ID>.md`).

## Orphan tests

| Test | Why it has no trace | Action |
|------|---------------------|--------|
| <file::name> | <no linked scenario/FR> | link or remove |
