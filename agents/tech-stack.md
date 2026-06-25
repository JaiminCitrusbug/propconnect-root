# Tech Stack (approved versions & commands)

Tool-neutral standard. The pinned, approved stack for this project and the exact commands the gates run. If a ticket needs something not listed here, that is a decision for a human — raise it, do not silently add a dependency.

> Versions below match the design system's proven stack and the versions the validation gate passed against. Keep this file the single source of truth; if you upgrade, change it here and re-run the gate.

## Backend (Python)

- **Language / runtime:** Python 3.12+
- **Framework:** FastAPI (ASGI, `uvicorn` for local run)
- **DB:** PostgreSQL 15+
- **ORM / migrations:** SQLAlchemy 2 + Alembic (every schema change is a migration; `DATABASE_SCHEMA.dbml` is the canonical schema — on conflict, the dbml wins and the mismatch is logged for a human, never silently reconciled)
- **Auth:** JWT (access token), `bcrypt` for password hashing, role-from-DB
- **Validation:** Pydantic v2
- **Tests:** `pytest` + `pytest-cov`
- **Lint / type / security:** `ruff`, `mypy`, `bandit`

Commands (used by `make verify` and CI):

```
ruff check .
mypy .
pytest --cov --cov-fail-under=80
bandit -r src -ll
```

## Frontend (Node)

- **Runtime:** Node 20 LTS or 22+ (Node 24 acceptable)
- **Language:** TypeScript 5.9
- **UI:** React 18.3
- **Build / dev:** Vite 5.4
- **Styling:** Tailwind CSS 3.4 — the shared theme is imported from the DESIGN repo; **never define a second palette**
- **Data fetching:** TanStack Query 5
- **Forms:** React Hook Form 7 + Zod 4 (schema validation shared with the API contract where possible)
- **HTTP:** Axios 1
- **Tests:** Vitest 1.6 (unit/component) + Playwright 1.61 (e2e + visual-regression)
- **Lint / type:** ESLint (flat config), `tsc --noEmit`

Commands (used by `make verify` and CI):

```
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
npm run test        # vitest run --coverage  (threshold 80% in config)
npm run build       # vite build
npm run test:visual # playwright visual-regression
```

> If the repo's script names differ, fix the scripts to match these names (the Makefile and CI assume them) rather than editing every caller.

## Rules

- Pin versions; do not float to `latest`. An upgrade is a reviewed change, not a side effect.
- Backend and frontend share contracts (request/response shapes); keep them in sync — a field change is reconciled against the data model first (`prompts/_reconcile-fields.md`).
- No new runtime dependency without a human decision recorded.
