# Design → Development Handoff (v2 — React + Tailwind, reuse not regenerate)

Tool-neutral standard. Connects Boundary 1 (approved design) to Boundary 2 (development) by **reusing** the approved UI, not re-describing or regenerating it. The approved component is the spec; the build wraps it with data and states.

## The format standard (locked)

- The approved hand-off is **React + Tailwind, presentational components, on one shared Tailwind token theme**. Presentational = no data fetching, no business logic — so development adds API + state cleanly.
- The approved design lives in a **separate design repo** at the workspace root; the frontend **references** it (imports the shared theme; reads the approved components).
- One **shared Tailwind theme** is authored in the design repo and imported by the FE — a single source of truth for tokens. Never re-derive a second palette.
- Legacy **HTML + plain CSS** screens are handled by a **one-time normalize** into the shared React+Tailwind library, then behave like the standard.

## The five safety rules (unchanged from v1)

1. **Approved only** — reuse a component only from an approved screen.
2. **The approved screen is the source of truth** — describe/transform it, never redesign it.
3. **Tokens locked** — colours/fonts from the shared theme, never re-derived or invented.
4. **Don't invent UI** — an uncovered screen goes back to design, never filled with a default.
5. **Flag discrepancies** — a screen that contradicts the SRS/ticket is logged for human resolution, never silently reconciled.

And the boundary holds: the approved component carries the **visual + states**; **functional behaviour** (real links, keyboard, ARIA, validation, scroll) is built and verified in development under the gates.

## Three parts

### Part A — Extract once (run at handoff)  →  `prompts/_import-design-tokens.md`
1. Import the shared Tailwind theme into the FE.
2. Build the **shared component library once** (atoms/molecules/organisms) from the approved repeated components.
3. Extract two lightweight indexes (so later tasks read a line, not full HTML):
   - `design/index/screen-fields.md` — per screen → the data fields it shows/captures (for the backend).
   - `design/index/component-map.md` — per screen → shared components used + path to the approved component (for the frontend).

### Part B — Backend design-awareness (per backend task)  →  `prompts/_reconcile-fields.md`
Before writing a feature's API, read the ticket + `DATABASE_SCHEMA.dbml` + that screen's `screen-fields` row, and reconcile field-by-field: does every field the screen shows exist in the model, returned by the API, named consistently? **Mismatches are logged, raised for human intervention, and the relevant task data is updated once resolved** — never silently reconciled (the dbml is canonical; a real mismatch is a design fix or a dbml/SRS change/CR).

### Part C — Frontend componentizes (per frontend task)  →  `prompts/_inject-ui-spec.md`
Reuse the approved component (markup + Tailwind classes from the shared theme), compose from the shared library, then add only the **delta**: loading/empty/error states, API wiring, interaction logic. The approved screen stays as the fidelity reference for the visual check (Fix #11).

## The manifest

`docs/design/DESIGN_HANDOFF_MANIFEST.md` records each approved screen, the design-repo path, the ticket(s) it maps to, and the convergence status — the G3 record that design, SRS, stories, and tickets agree before code.

## Token-efficiency rules

Reference assets by file path (never paste HTML repeatedly); read the small indexes per task, not the full components; build shared components once; same Tailwind theme both sides so classes carry over; work per screen in small batches reusing the growing library.

## Portability

Single source = this file. Adapters point here (Claude Code `AGENTS.md`; Cursor/Windsurf rules).
