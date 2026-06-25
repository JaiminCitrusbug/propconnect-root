# _scaffold-repos — lay out the BE + FE repos to the kit architecture

Tool-neutral. Run **once** during setup, after the repos exist and the architecture standards are present, **before** `make setup` and before any feature task. This creates structure and dependency manifests only — **no feature code**.

Read first:
- `agents/backend.md` — the layered backend structure.
- `agents/frontend.md` — the atomic frontend structure.
- `agents/tech-stack.md` — the approved versions and the script names the gates expect.

Do:
1. **Backend** (`<BACKEND_REPO>/`): create the layered tree from `agents/backend.md` — `src/{domain,application,infrastructure,interfaces}/`, `tests/`, `alembic/`, `config/`. Add the dependency manifest (e.g. `pyproject.toml` / `requirements.txt`) pinned to `tech-stack.md`, an app entrypoint, settings/env loading, and a `.gitignore` (exclude venv, `__pycache__`, `.env`).
2. **Frontend** (`<FRONTEND_REPO>/`): create the atomic tree from `agents/frontend.md` — `src/{components/{atoms,molecules,organisms,layout},features,pages,hooks,lib/api,types,styles}/`, `tests/`. Add `package.json` with the **exact script names** the Makefile/CI expect (`lint`, `typecheck`, `test`, `build`, `test:visual`), `tsconfig.json`, `vite.config.ts` (+ vitest), `tailwind.config.ts` that **imports the shared theme from the DESIGN repo** (verify the relative path resolves), `postcss.config`, ESLint flat config, `playwright.config.ts`, `index.html`, an `src/` bootstrap, and a `.gitignore` (exclude `node_modules`, `dist`, coverage).
3. Confirm both repos install and the gate commands run (even with zero tests): backend lint/type import-clean; frontend `npm install` succeeds and `typecheck`/`build`/`lint`/`test` run (tests may `passWithNoTests`; the 80% coverage threshold will stay red until real tests land — that is expected at scaffold time).
4. Record what you created and any deviation (e.g. a script name you had to adjust) in `STATE.md` and append to `docs/audit/AUDIT_LOG.md`.

Do not:
- Write any feature logic, endpoints, or screens — structure, config, and manifests only.
- Invent a structure — it is defined by `agents/backend.md` / `agents/frontend.md`. If those files are missing, STOP and report; do not guess a layout.
- Hardcode design tokens or define a second palette — the FE consumes the shared theme only.

Report back: the two trees created, that `npm install` / dependency install succeeded, which gate commands ran, and any script-name or path adjustment you made.
