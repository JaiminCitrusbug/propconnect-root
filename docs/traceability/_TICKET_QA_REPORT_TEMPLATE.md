# Ticket QA Report

- Date: <YYYY-MM-DD>
- Tickets scanned: <n>
- Run before implementation: <yes/no>   <!-- should be yes -->

## Findings

| # | Severity | Ticket (file) | Issue | Suggested fix (as a question) |
|---|----------|---------------|-------|-------------------------------|
| 1 | Blocker / Major / Minor | `DS-02-2.md` | "the backend must robust CSV parsing" — missing verb | Should this read "must implement robust CSV parsing"? |
| 2 | Minor | `DS-02-2.md` | literal `?` where an em-dash/arrow belonged (acceptance criteria 4) | Replace `?` with the intended `—`? |

Severity:
- **Blocker** — the requirement is ambiguous, contradictory, or missing such that code built from it would likely be wrong. Fix before implementation.
- **Major** — a required section/field is missing or a reference is broken.
- **Minor** — cosmetic noise (glyphs, run-on lines) that does not change meaning.

## Summary

- Blocker: <n>   Major: <n>   Minor: <n>
- Safe to start implementation? <yes / no — fix Blockers first>

> The QA pass reports only. A human (BA) fixes the source ticket or re-generates it — the AI does not silently rewrite requirements.
