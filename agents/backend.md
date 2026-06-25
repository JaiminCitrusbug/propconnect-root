# Backend Standard (layered architecture)

Tool-neutral standard, loaded for the backend half of a feature task. The backend is built in clean, testable layers so every task drops into the same place and nothing leaks across boundaries. Versions are in `agents/tech-stack.md`; security/NFR rules are in `agents/delivery.md`; testing/git discipline is in `agents/universal.md`.

## Layered structure (the layout to scaffold and respect)

```
src/
├── domain/          # entities, value objects, domain rules — no framework imports
├── application/     # use-cases / services — orchestrates domain + ports; the business logic
├── infrastructure/  # DB models, repositories, external integrations, storage adapters
└── interfaces/      # FastAPI routers/controllers, request/response schemas, dependencies
tests/               # mirrors src/ ; unit (domain/application) + integration (interfaces/infra)
alembic/             # migrations (one per schema change)
config/              # settings, env loading
```

## Dependency rule (which way imports point)

`interfaces → application → domain`, and `infrastructure` implements ports defined in `application`/`domain`. **Domain never imports framework, DB, or HTTP.** Application never imports FastAPI. If you need a dependency the wrong way, define a port (interface) and inject the implementation.

## Per-task rules

- **Reconcile fields first.** Before writing an endpoint, run `prompts/_reconcile-fields.md`: check the screen's fields against `DATABASE_SCHEMA.dbml`. A mismatch is logged and raised to a human — never silently reconciled.
- **One migration per schema change** (Alembic), applied and verified; never hand-edit a shipped migration.
- **Schemas live in `interfaces/`** (Pydantic request/response). Keep one shape per contract; don't return two different bodies for the same error.
- **Auth/authz on every protected route** via a shared dependency (e.g. `require_admin` / `require_role`) — reuse it, don't re-implement per route. Denials are audited (see `delivery.md`).
- **Errors use the project's error contract** (stable code + message). Document new codes in the ticket.
- **Tests for every layer touched** — unit for domain/application, integration for interfaces/infra. The validation gate (`agents/validation-gate.md`) must run green with evidence.

## Definition of done (backend half)

Endpoint implemented in the right layers · migration applied · auth/authz enforced and audited · error contract honoured · tests written **and run green** with coverage ≥ threshold · fields reconciled and any mismatch logged for a human.
