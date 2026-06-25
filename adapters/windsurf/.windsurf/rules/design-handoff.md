---
trigger: manual
---

# Design → Dev Handoff v2 (invoke for extract / reconcile / componentize)

Follow `agents/design-handoff.md` (v2) — the single source of truth.

- Part A (once): `prompts/_import-design-tokens.md` — import the shared Tailwind theme, build the shared component library, extract the screen-fields + component-map indexes.
- Part B (backend task): `prompts/_reconcile-fields.md` — reconcile screen fields vs dbml; log mismatches, raise for human, update task data; never silently reconcile.
- Part C (frontend task): `prompts/_inject-ui-spec.md` — reuse the approved React+Tailwind component (same classes), add only the delta (states/API/interaction).
- Never invent UI or tokens; reference assets by path; the approved component is the spec.
