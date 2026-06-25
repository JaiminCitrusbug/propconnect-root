# _import-design-tokens — Part A: extract the design system once

Tool-neutral. Run once at handoff (refresh when the design repo changes). This is the token-saving step: extract the heavy material once so later tasks read small artifacts.

Read first:
- `agents/design-handoff.md` — the standard.
- the **design repo** at the workspace root (the shared Tailwind theme + the approved screens).
- `agents/frontend.md` + `agents/tech-stack.md` — atomic-design + Tailwind rules.

Do:
1. **Import the shared theme** — bring the design repo's Tailwind theme into the FE (one shared source of truth: colour, type, spacing, radius, motion). Do not re-derive a second palette.
2. **Build the shared component library once** — from the approved repeated components, create the atoms/molecules/organisms (Button, Input, Table, Card, Badge, Modal, Nav…) in `src/components/`, built from the theme only. Approved React components map in near-directly; legacy HTML+CSS screens are normalised here (translate CSS → theme once, build the component once).
3. **Extract the two indexes:**
   - `design/index/screen-fields.md` — per screen → the data fields it shows/captures.
   - `design/index/component-map.md` — per screen → the shared components it uses + the path to its approved component.

Do NOT:
- Invent tokens, components, or screens not in the approved design.
- Paste full component HTML into the output — reference by path.

Report back: theme imported, components built, screens indexed, and any screen that is HTML+CSS and was normalised.
