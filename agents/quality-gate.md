# CI Quality Gate (the un-foolable backstop)

The durable enforcement layer. Fixes #1 (validation gate) and #2 (review) run on the honor system — the agent is supposed to check itself. This gate runs the same checks **on a server, on every pull request, and physically blocks merge** if any fail. It cannot be talked past, and it does not care whether the code was written by Claude Code, Cursor, Windsurf, or a human — which makes it the genuinely tool-neutral layer of the kit.

This build uses **only free, open-source scanners** (no SonarQube), on **GitHub Actions**.

## What the gate enforces (all must pass to merge)

Backend (Python):
- Lint — `ruff check` (zero errors)
- Type-check — `mypy` (zero errors)
- Tests + coverage — `pytest --cov --cov-fail-under=80`
- Security lint — `bandit` (no medium+ findings)

Frontend (Node):
- Lint — `eslint` (zero errors)
- Type-check — `tsc --noEmit` (zero errors)
- Tests + coverage — `vitest run --coverage` (threshold 80% in config)
- Build — `vite build` succeeds

Security (both repos):
- Secret scan — `gitleaks` (no secrets committed)
- SAST — `semgrep` (no error-level findings)

## The rules

- **Merge is blocked on any failure.** Enforced by GitHub branch protection requiring these checks (manual one-time setup — see INTEGRATION).
- **No bypass for AI or humans.** Same gate for everyone.
- **No weakening to pass.** Don't lower the coverage threshold, skip tests, or add blanket scanner ignores to go green. Fix the code or justify a specific, reviewed suppression.
- **Same commands as local.** The gate runs what `make verify` (Fix #1) runs, so "green locally" means "green in CI". No surprises.

## How it connects

- Backstops #1 and #2 — the checks the agent self-runs are now also enforced server-side.
- Severities align with #2's review (Blocker/Major) so a finding maps to the gate that blocks on it.
- Makes the metric in #8 real: the line previously "SonarQube pass/fail" is now "CI quality gate pass/fail + coverage %", measured from the Actions runs.

## Why no per-tool adapter

CI is inherently tool-neutral: it runs on the server regardless of which assistant produced the code. There is nothing to load into Claude Code / Cursor / Windsurf — the gate enforces itself. (The agent-side rule "CI must pass before a task is done" already lives in `universal.md` and `delivery.md`.)
