# propconnect-DESIGN

The PropConnect **design repo** — the engineering hand-off per the master kit (§9). Approved,
presentational **React + Tailwind** screens built on **one shared theme**, that the frontend reuses
directly (it adds API + state; it never re-invents the look).

## Run
```bash
npm install
npm run dev      # http://localhost:5173 — dev harness with a state-preview top bar
npm run build    # production build (also the compile check)
```

## Structure (maps to the §9 hand-off contract)
```
theme/                      # shared theme — the SINGLE token source the FE imports
  theme.css                 #   token values (CSS vars, light + dark)
  tailwind.theme.js         #   Tailwind mapping (imported by tailwind.config.js)
src/
  components/ui/            # shared presentational component library
  components/layout/        # shells (nav)
  screens/                  # approved presentational screens (tagged to US/ticket ids)
  data/                     # real sample content (no placeholder)
index/                      # screen-fields.md, component-map.md (backend/frontend reference)
DESIGN-SYSTEM.md            # the one style list + component catalog
```

## Contract
1. React + Tailwind, **presentational only** — no data fetching, no business logic, no API calls.
2. **One shared theme** (`theme/`) — the single token source; never a second palette.
3. Only **human-approved** screens live in `src/screens/`.
4. States + responsive are built into the components.
5. Each screen is **tagged with its US/ticket id(s)** (see the file header + `index/`).

## Brand
Colours + fonts are **LOCKED** from `BRAND/` (indigo `248 82% 57%`, Inter, slate, 0.5rem radius). Layout,
spacing, hierarchy and polish are free to improve. Derived trust tokens (badge coral/amber/cool, verified
green) are flagged in `theme/theme.css` as approved additions.
