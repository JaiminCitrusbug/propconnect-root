# PropConnect Design — build log

Master-kit design-build process. One source of truth → extract system → generate in small batches,
each: build → fresh-eyes CHECK → fix → human review → approve.

## Phases
| Phase | Status |
|---|---|
| Direction (feeling, audience, quality bar, nav) | ✅ locked — `../DIRECTION.md` |
| References + anti-references | ✅ locked — `../REFERENCES.md` |
| Explore (3 directions) → pick | ✅ Direction C "Card Grid" — `../explore/` |
| Representative screen (Buyer Listing Detail) | ✅ **approved** — source of truth |
| Extract (shared theme + component library) | ✅ done — `theme/`, `src/components/` |
| Design system v1 | ✅ **locked** — `DESIGN-SYSTEM.md` |

## Generated batches
| Batch | Screens (US) | Status |
|---|---|---|
| Representative | Buyer Listing Detail (US-7-1, US-10-3) | ✅ approved |
| Auth | Register (1-1), Verify OTP (1-1), Role selection (1-2), Login (1-3) | ✅ approved |
| Admin · foundation | Admin Login (13-1), KPI Dashboard (19-1) | ✅ approved |
| Buyer | Dashboard, Search, Shortlist, Compare, Messages, Viewings (6-x, 7-x, 8-x, 9-1) | ✅ built + CHECK'd |
| Seller | Dashboard, KYC, Badges, Listings, Wizard, Leads, Analytics, Payments (2-x, 5-x, 10-1/2, 11-x) | ✅ built + CHECK'd |
| Agent / Agency | Agent dashboard/KYC/inventory/dual-role (3-1, 3-4, 12-1, 12-4); Agency KYC/consolidated/team/inbox (3-2, 3-3, 12-2, 12-3) | ✅ built + CHECK'd |
| Admin · remaining | Users, KYC queue/review, Moderation, Templates, Trust, Graph, Ranking, Notifications (4-x, 13-2/3/4, 14-x, 15-x, 16-x, 17-x, 18-x) | ✅ built + CHECK'd |
| Gap closure (button-trace audit) | Conversation thread (8 / 11-2 / 12-3), Viewings & Calendar (9-2), Template editor (4-1), Notification center (18-1), reservation checkout (10-3), admin doc-viewer + listing-preview (13-4 / 14-1), Trust-weights config (15-1), seller Trust-Tier label (15-2) | ✅ built + CHECK'd |

**All flows + audited gaps generated — 41 screens. Build + typecheck clean. Awaiting final human review.**
Coverage: every Phase-1 user story now has a screen/surface (system-only stories — duplicate detection,
auto-publish, webhooks, nightly ranking, SMS gateway — remain admin flags/notes by design).

## Component library (`src/components/`)
ui: `Button`, `Badge`, `Card`, `Banner`, `StatTile`, `KpiCard`, `TrustRow`, `Input`, `Textarea`, `Select`, `Checkbox`, `OtpInput`, `Modal`, `RoleCard`, `Table`, `ProgressBar`, `Stepper`, `UploadField`, `Tabs`, `SegmentedControl`, `EmptyState`, `NotificationCenter`
layout: `BuyerTopBar`, `AuthLayout`, `AdminLayout`, `DashboardLayout`
Persona sidebars centralized in `src/lib/personaNav.ts`. The component set is complete for the built screens.

## Indexes (`index/`)
Cover the foundation screens (Listing Detail, Auth, Admin foundation). The bulk-generated screens are
self-documenting (US-tagged file headers + component imports); the dev kit can extract the remaining
`screen-fields` / `component-map` entries once if needed (per the kit, indexes are optional).

## Resume
`npm install && npm run dev` → http://localhost:5173 (dev harness: screen + state pickers).
Indexes in `index/` map each screen → data fields (backend) and → components (frontend).
