# PropConnect — Design System v1

Extracted from the approved **Buyer Listing Detail** screen (the source of truth). Every screen and
component is built from this — nothing hardcoded, one palette only.

## Single token source
- **Values:** [`theme/theme.css`](theme/theme.css) — CSS variables, light + dark. Brand tokens are
  verbatim from `BRAND/design-system/` (**LOCKED**); derived trust tokens are flagged in-file.
- **Tailwind mapping:** [`theme/tailwind.theme.js`](theme/tailwind.theme.js) → imported by
  [`tailwind.config.js`](tailwind.config.js).
- The frontend imports these exact files. **Never a second palette.**

## Colour (semantic → use)
| Token | Value | Use |
|---|---|---|
| `primary` | indigo `248 82% 57%` (~#4F37EB) | primary CTAs, links, active nav, focus ring |
| `foreground` | slate `222 84% 5%` | headings, body text |
| `muted` / `muted-foreground` | `210 40% 96%` / `215 16% 47%` | surfaces, secondary text, hairline fills |
| `secondary-foreground` | `222 47% 11%` (#324157 family) | emphasis body text |
| `border` / `input` | `214 32% 91%` | 1px hairlines |
| `destructive` | `0 84% 60%` | errors, danger banners |
| `success` *(derived)* | green `142 71% 29%` | KYC Verified, Published |
| `gold` *(derived)* | amber `35 64% 42%` | Gold badge / premium accent |
| `coral` *(derived)* | `1 64% 58%` | Standard badge |
| `platinum` *(derived)* | cool `250 30% 52%` | Platinum badge |
| `warning` *(derived)* | amber `32 80% 40%` | warning notices (e.g. expired OTP) — kept separate from `gold` |

Derived tokens are observed from the reference product screens (ref4 badge pills) — not in the brand
file. Approved as additions; change here if you want them tuned.

## Type — Inter
11–12px meta/labels · 13–14px body & controls · 15–16px section titles · 18px stat values · 20px console
(app-shell) title · 22–24px focused-page title. Weights 400 / 500 / 600 / 700.

## Radius & surface
`--radius: 0.5rem` → `rounded-lg` cards, `rounded-md` controls/tiles, `rounded-full` pills. Cards: white
on light canvas, 1px border, minimal shadow — calm, bank-grade.

## Layout
Page `max-w-6xl`, `px-4`, `gap-4`. 12-column card grid (`lg:col-span-8` / `lg:col-span-4`); stacks to one
column on mobile.

## Component catalog — `src/components/`
| Component | Variants / props | States |
|---|---|---|
| `ui/Button` | `primary` · `outline` · `ghost` | hover · focus ring (primary) · disabled |
| `ui/Badge` | `gold` · `standard` · `platinum` · `success` · `warning` · `neutral` · `danger` | static pill |
| `ui/Card` | `className` | surface |
| `ui/Banner` | `info` · `muted` · `success` · `warning` · `danger` | inline notice |
| `ui/StatTile` | `icon` · `value` · `label` | static |
| `ui/TrustRow` | `icon` · `label` · `value` | static |
| `ui/Input` | `label` · `hint` · `error` | default · focus · error · disabled |
| `ui/OtpInput` | `value` · `length` · `invalid` | filled · empty · invalid |
| `ui/Modal` | `open` · `title` · `onClose` | shown / hidden (UI state) |
| `ui/RoleCard` | `icon` · `title` · `blurb` · `cta` · `chip` · `selected` · `footnote` | default · selected |
| `layout/BuyerTopBar` | `active` | sticky nav |
| `layout/AuthLayout` | `max` (sm / md / lg) | centered masthead shell |
| `ui/Table` | `Table` + `Thead`/`Tbody`/`Tr`/`Th`/`Td` | data table |
| `ui/KpiCard` | `label` · `value` · `sub` · `icon` | dashboard metric (left-aligned) |
| `layout/AdminLayout` | `active` · `title` · `subtitle` · `actions` | console shell (icon rail + topbar) |

Icons: `lucide-react`. Added so far — Auth: `Input`, `OtpInput`, `Modal`, `RoleCard`, `AuthLayout`. Admin:
`AdminLayout` (icon-rail shell), `Table`, `KpiCard`. Remaining (land with their first screen): file-upload,
`Tabs`, wizard/stepper.

## States demonstrated on the approved screen
`default` · `withdrawn/sold` (+ Similar Properties) · `fraud-flagged` (caution). Toggle in the dev harness
top bar.

## Responsive
Mobile-first: 12-col grid collapses to 1 col; nav hides to a compact bar; tiles wrap 2→4 across `sm`/`lg`.
