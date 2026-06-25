# Frontend Standard (atomic, reuse-approved-UI)

Tool-neutral standard, loaded for the frontend half of a feature task. The frontend is built by **reusing approved React + Tailwind components** from the design system and adding only the delta — never by inventing UI. Versions are in `agents/tech-stack.md`; security/NFR in `agents/delivery.md`; testing/git discipline in `agents/universal.md`.

## Atomic structure (the layout to scaffold and respect)

```
src/
├── components/
│   ├── atoms/        # buttons, inputs, labels — from the shared library
│   ├── molecules/    # field groups, cards
│   ├── organisms/    # forms, tables, drop-zones
│   └── layout/       # shells, headers, nav
├── features/         # one folder per feature/screen: hooks + API calls + composition
├── pages/            # routed screens
├── hooks/            # shared hooks
├── lib/api/          # Axios client + typed endpoints
├── types/            # shared domain types
└── styles/
tests/                # vitest (component) ; tests/visual/ (playwright baselines)
```

## The non-negotiable: reuse, don't invent

- The shared component library is built **once** at handoff (`prompts/_import-design-tokens.md`) from the approved DESIGN repo, on the shared theme.
- Per task, run `prompts/_inject-ui-spec.md`: take the approved screen (tagged with its ticket id) and add only the **delta** — the four states (empty/loading/error/success), API wiring, and interactions.
- **Tokens are locked.** Colours/spacing/fonts come from the imported Tailwind theme. Never hardcode a value or define a second palette.
- If no approved screen exists for the ticket, it is **Uncovered** — flag it, do not guess a UI.
- After building, run `prompts/_visual-check.md` — the built screen must match the approved baseline (visual-regression, #11). A diff means fix the build, not the baseline.

## Per-task rules

- **Data via TanStack Query** (queries/mutations); no ad-hoc fetch-in-component.
- **Forms via React Hook Form + Zod**; validate against the same contract the API enforces.
- **No secrets, no business rules in the client.** Authz is enforced server-side; the UI only hides/show-by-role for UX, never as the security boundary.
- **Tests:** component tests for states and interactions; a visual baseline per screen. The validation gate must run green with evidence.

## Definition of done (frontend half)

Screen built from the approved component (not a new one) · four states + API wiring + interactions added · theme tokens only · visual-check matches the approved baseline · component tests written **and run green** with coverage ≥ threshold.
