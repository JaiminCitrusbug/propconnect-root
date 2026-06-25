# Screen → shared components used (frontend reference)

Per the hand-off contract: development **reuses** these exact components (same Tailwind classes) and adds
only the delta (state wiring, API, interactions).

## Buyer Listing Detail — US-7-1, US-10-3
- `layout/BuyerTopBar`
- `ui/Card`
- `ui/Badge` — variants used: `success` (Published), `gold` (seller), plus `standard` / `platinum` (Similar)
- `ui/Button` — variants used: `primary` (Message seller), `outline` (Request viewing), `ghost` (Save, Reservation)
- `ui/Banner` — tones used: `muted` (withdrawn), `danger` (flagged)
- `ui/StatTile` — key facts (beds/baths/size/year)
- `ui/TrustRow` — KYC / response / trust tier
- local: `MediaPill` (listing media affordance — not a system primitive)
- icons: `lucide-react`

## Auth flow — US-1-1, US-1-2, US-1-3
- `layout/AuthLayout` (all four)
- `ui/Card`, `ui/Input`, `ui/Button`
- Register: `Input` (+ error state), `Button`, `Card`
- VerifyOtp: `OtpInput`, `Banner` (warning / danger), `Button`
- RoleSelection: `RoleCard` (+ `chip` → `Badge`), `Card`
- Login: `Input`, `Banner` (danger), `Modal`, `Button`
- icons: `lucide-react`

## Admin console — US-13-1, US-19-1
- AdminLogin: `layout/AuthLayout`, `ui/Card`, `ui/Input`, `ui/Button`, `ui/Banner` (denied)
- AdminDashboard: `layout/AdminLayout` (icon rail + topbar), `ui/KpiCard`, `ui/Card`, `ui/Table`
  (+ Thead/Tbody/Tr/Th/Td), `ui/Badge` (success / warning), `ui/Button`
- icons: `lucide-react`
