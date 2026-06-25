# EP-20 — Flow Integration Plan (post-pre-mortem)

## Context

PropConnect was built feature-by-feature with strong discipline — every PC-* ticket is a working, gate-green, reviewed vertical slice. But **nothing connects the slices into working end-to-end journeys.** This is a foundational connective-layer gap (not a single bug), spanning all four directions: BE↔BE state gating, FE↔FE navigation, BE→FE (consuming live state), FE→BE (calling the right endpoints). The KYC "Start KYC" button is just one visible symptom.

**Verified in live code (2026-06-24):** no router (`propconnect-fe/src/App.tsx` is a `useState` view-switcher; `react-router-dom` not installed); ~10 built screens orphaned; layout shells unused (only `AuthLayout` rendered); no route guards; KYC CTA at `DashboardHome.tsx:267-271` keys off static `me.access.kyc_form` instead of live `/kyc/status`. The data layer (`src/lib/api/*`) and backend gating endpoints (`/auth/me`, `/kyc/status`, `/auth/select-role`) already exist and need no changes. The design IA (`propconnect-DESIGN/src/lib/personaNav.ts`, 4 shells, ~40 approved screens) is ready to wire to.

**Corrections vs. the source brief (it was a sandbox copy):** `docs/CARRY_FORWARD.md` already exists and tracks the wiring debt (EP-20 *closes* its rows, doesn't restore the file); the project is further along — PC-9-2-1/EP-9/EP-10 Done, EP-11 started (PC-11-1-1 Done), so the actual next task is **PC-11-2-1**.

**Outcome wanted:** a connective layer (react-router + per-role shells + status-aware guards reading `/auth/me` + `/kyc/status`), every orphaned screen wired to its approved nav slot, the KYC CTA fixed, a dedicated awaiting-review lock screen, and "mount into shell + add guard" baked into every future ticket's DoD — so the product is navigable, guarded, and testable end-to-end, and no new orphans accrue.

## Decisions (confirmed with the user)

- **Scope:** EP-20 is the **connective layer for all roles** — it wires already-built screens into journeys + router/guards/shells + 3 net-new screens (Messages thread-list, Awaiting, 404) + an E2E smoke harness + DoD/process updates. It does **not** build new product features.
- **Sequencing — two passes:** (1) **Pass 1 now** — pause EP-11 after PC-11-1-1, build the foundation and wire everything already built; (2) resume **EP-11→EP-19**, each ticket now carrying the new DoD (mount + guard); (3) **Pass 2 after EP-19** — a final integration/regression sweep.
- **Admin — hybrid (isolated session):** mount `AdminApp` as the single element of an exclusive `/admin/*` route **outside** `AuthProvider`, keeping its `pc_admin_access_token` session. Avoids the shared `setUnauthorizedHandler` collision. Not folded into `useSession`.
- **No backend changes** — with one flagged exception (see Risk M1). A ticket that needs a BE feature change is a missed feature, not integration.

## Pre-mortem — what would have gone wrong, and the fix

| # | Failure if shipped as originally planned | Correction in this plan |
|---|---|---|
| G1 | App.tsx rewrite would orphan the **callback-based** navigation of 5 already-wired screens (`onBack`, `onStartKyc`, `onUpdateKyc`, `onManageTeam`, `onAddSellerRole`). | **Keep each screen's callback-prop interface**; supply router-aware callbacks (`useNavigate`) from thin route-wrapper elements. Don't touch screen internals. |
| G2 | Splitting the register→OTP→role wizard into separate routes would drop the `rawContact`/`displayContact` state `AuthFlow` passes between steps. | **Keep `AuthFlow`/`AuthGate` as one internal state machine** at the unauthenticated branch. Router governs authenticated post-login routing, not OTP substeps. |
| G3 | `MessageThread` needs `selfProfileId`, but `/auth/me` (`MeResult`) returns only `user_id` + roles. Wiring messaging would silently mark every message as "not mine." | Treated as a **scoped spike** in PC-20-2-1 (Risk M1): derive self profile from the thread/openThread payload if possible; otherwise the single permitted additive BE change is exposing `profile_id` on `/auth/me`. |
| G4 | `App.test.tsx` (and any App-rendering test) break under a router with no plan to fix them → red gate. | Foundation ticket **updates `App.test.tsx`** to wrap in `MemoryRouter`. Keeping callback props (G1) keeps `DashboardHome.test.tsx` green. |
| G5 | `RoleRoutedScreen` is a dead-end (its CTA isn't wired); leaving it in place means role selection lands nowhere. | **Replace it** with a `destinationFor()`-driven `navigate` after `select-role`. |
| O1 | `RequireCreateListing` route guard bounces users off the wizard URL — worse UX, extra code. | **Drop it.** Gate the "Create listing" CTA (disabled when `!can_create_listings`) + rely on the existing BE re-check at draft/submit. |
| O2 | Custom Vite history-fallback middleware — unnecessary complexity. | **Rely on Vite's default `appType:'spa'`** fallback (dev + preview). No middleware. |
| O3 | A 4th guard + new 401-redirect plumbing. | **3 guards** (`RequireAuth`/`RequireRole`/`RequireStatus`) + an index `PostLoginRedirect`. Logout/401 uses the existing `401 → anonymous → RequireAuth` chain — no new plumbing. |

## Canonical post-login routing rule (one source of truth)

A pure `destinationFor(role, kycStatus)` in `propconnect-fe/src/lib/auth/routing.ts`, called by the guards and the post-login redirect:

| State | Route |
|---|---|
| unauthenticated | `/login` |
| authenticated, no role | `/select-role` |
| BUYER | `/buyer` |
| `{role}` · NOT_SUBMITTED | `/{role}/kyc` |
| `{role}` · PENDING_VERIFICATION | `/{role}/awaiting` (lock; sign-out only) |
| `{role}` · VERIFIED | `/{role}` (Create-listing CTA enabled iff `can_create_listings`) |
| `{role}` · ACTION_NEEDED | `/{role}/kyc` (resume) |
| `{role}` · UPDATE_REQUIRED | `/{role}/kyc-update` |

`{role} ∈ seller | agent | agency`. **Dual-role (SELLER+AGENT):** the URL *is* the active role; switching = navigating to the other role's path (keep the existing per-role dashboard buttons; no heavy role-switcher component).

## Frontend architecture (foundation — PC-20-1-1)

- **Entry:** add `react-router-dom` ^6; `src/main.tsx` wraps `App` in `BrowserRouter` (keep `QueryClientProvider` + `AuthProvider`); `App.tsx` becomes a `<Routes>` tree (delete the view `useState` + `isAdminPath` sniff). **Unauthenticated branch renders the existing `AuthGate`** (login/register/OTP/role wizard stays internal — G2).
- **Hooks** (new, beside `src/lib/auth/AuthContext.tsx`):
  - `useSession()` — thin wrapper over existing `useAuth()`; adds `isAuthenticated`, `roles`, `hasRole(r)`, `primaryRole` (precedence AGENCY > AGENT > SELLER > BUYER, matching existing logic). No new network call.
  - `useKycStatus(role)` — `useQuery(['kyc-status', role], () => fetchKycStatus(role))` over existing `src/lib/api/kyc.ts`; `enabled: role !== BUYER`; `staleTime` a few minutes so guards don't refetch-storm. The live status the guards + KYC CTA read.
- **Guards** (new, `src/lib/auth/guards/`) — layout-route components rendering `<Outlet>` or `<Navigate>`: `RequireAuth` (loading→spinner, anonymous→`/login`), `RequireRole` (redirect home if role missing), `RequireStatus allow={[...]} role=` (redirect via `destinationFor` if live status not allowed). Plus `PostLoginRedirect` index element implementing the table once.
- **Shells** (`src/components/layout/`): thin route-layout wrappers composing the existing shells + `personaNav`, rendering `<Outlet>` — `SellerShell`/`AgentShell`/`AgencyShell` → `DashboardLayout`, `BuyerShell` → `BuyerTopBar`, `AuthShell` → `AuthLayout`. Replace the dead nav `<button>`s (`DashboardLayout.tsx:74`) with `NavLink`s via a new `navPath` map (key→route) beside `personaNav.ts`. Replacing hardcoded `DASH_NOTIFS` with live data is **out of scope** (carry-forward).
- **Route-wrapper callbacks (G1):** each existing screen keeps its props; the route element supplies them, e.g. `/{role}/kyc` → `<SellerKycScreen role={role} onBack={() => navigate(`/${role}`)} />`. No screen-internal rewrites.
- **NotFound** (`*`) route — trivial, lives in this ticket.
- **Tests (G4):** update `App.test.tsx` to render within `MemoryRouter`.

### Route tree
```
/login /register /reset                 (AuthShell → AuthGate; OTP/role wizard internal)
/                                        PostLoginRedirect
/select-role                             (authenticated, no role)
/buyer        (RequireAuth + RequireRole BUYER + BuyerShell)
   index                      -> PropertySearch
   /buyer/listing/:id         -> ListingDetail (404/withdrawn/flagged in-screen)
   /buyer/shortlist           -> Shortlist (+ compare)
   /buyer/messages            -> Messages (NEW list)
   /buyer/messages/:threadId  -> MessageThread
   /buyer/viewings            -> Appointments
/{role}  seller|agent|agency  (RequireAuth + RequireRole + {Role}Shell + RequireStatus)
   /{role}/kyc          -> SellerKycScreen(role)   (allow NOT_SUBMITTED, ACTION_NEEDED)
   /{role}/kyc-update   -> KycUpdateScreen         (allow UPDATE_REQUIRED)
   /{role}/awaiting     -> AwaitingVerification NEW (allow PENDING_VERIFICATION)
   /{role}              -> {role} dashboard        (allow VERIFIED)
   seller: /seller/listings (+ ListingStatusActions per row),
           /seller/listings/new (ListingWizard; CTA gated on can_create_listings),
           /seller/availability, /seller/badges, /seller/analytics, /seller/payments
           (+ /seller/leads, /seller/viewings land via PC-11-2-1's own DoD)
   agent:  /agent/inventory, /agent/viewings, /agent/dual-role (AddSellerRoleScreen)
   agency: /agency (consolidated), /agency/team, /agency/inbox
/admin/*                      -> AdminApp (outside AuthProvider, isolated session)
*                             -> NotFound
```

### Orphaned screen → route + nav slot
| Screen (`propconnect-fe/src/features/...`) | Route | Nav slot |
|---|---|---|
| `search/PropertySearch` | `/buyer` (index) | BuyerTopBar Search |
| `listings/ListingDetail` | `/buyer/listing/:id` | deep link from cards |
| `listings/Shortlist` | `/buyer/shortlist` | BuyerTopBar Shortlist (+ compare) |
| `messaging/MessageThread` | `/buyer/messages/:threadId` | inside Messages |
| `viewing/Appointments` | `/buyer/viewings` | BuyerTopBar Viewings |
| `listings/ListingWizard` | `/seller/listings/new` | sellerNav Create listing (CTA-gated) |
| `listings/ListingStatusActions` | `/seller/listings` (per row) | sellerNav listings |
| `viewing/AvailabilityManager` | `/seller/availability` | sellerNav viewings |
| `dashboard/TrustLevelBadge` | seller/agent dashboard widget | on dashboard |

Wiring each screen resolves its matching `docs/CARRY_FORWARD.md` row — mark Resolved as each ticket lands.

## EP-20 ticket breakdown

All tickets follow the existing `docs/tickets/PC-<EP>-<STORY>-<TASK>.md` format; most are FE-only (BE: "no changes"). Per-ticket DoD: `make verify` green (evidence in `docs/gates/PC-20-x-y.md`); guard/auth tickets (1-1, 1-2, 4-1) also get a fresh-eyes review (`docs/reviews/`).

### Pass 1 — now (pause EP-11 after PC-11-1-1)

- **PC-20-1-1 — Router + shells + guards + hooks (FOUNDATION).** Add `react-router-dom`; rewrite `main.tsx`/`App.tsx`; `useSession`/`useKycStatus`; `RequireAuth`/`RequireRole`/`RequireStatus`; `destinationFor()` + `PostLoginRedirect`; 5 shells with `NavLink`s; route-wrapper callbacks for the 5 existing screens; `/admin/*` branch (isolated); `NotFound`; update `App.test.tsx`. Replace `RoleRoutedScreen` dead-end with `destinationFor` navigation (G5). Deps: none. **Risky → mandatory review.** DoD: every existing screen reachable by URL; guard table enforced; deep links + back button + sign-out work; `make verify` green.
- **PC-20-1-2 — KYC CTA fix + Awaiting lock screen.** Replace `DashboardHome.tsx:267` static flag with live `useKycStatus`; build `AwaitingVerification` (sign-out only, shown on every re-login while PENDING via `RequireStatus`). Deps: 1-1. DoD: re-login while pending always lands on `/awaiting`; VERIFIED shows dashboard with no Start-KYC button; CTA reflects live status.
- **PC-20-2-1 — Buyer discovery journey + Messages list.** Mount PropertySearch/ListingDetail/Shortlist/Appointments under `BuyerShell`; build the missing **Messages thread-list** (over `messaging.ts:listThreads`, design refs `buyer/Messages.tsx`/`shared/Conversation.tsx`); wire `MessageSellerButton`/`RequestViewingButton`/`ShortlistButton` targets; listing 404/unavailable handled in-screen. **Resolve `selfProfileId` (Risk M1).** Deps: 1-1. DoD: buyer traverses search→detail→shortlist/compare→message→request-viewing→appointments with no dead ends; happy + 404/unavailable + validation paths covered.
- **PC-20-3-1 — Seller dashboard wiring.** Mount Seller dashboard + `TrustLevelBadge` + My Listings (`ListingStatusActions` per row) + `ListingWizard` (CTA gated) + `AvailabilityManager` + Badges/Analytics/Payments under `SellerShell`. Resolves CARRY_FORWARD EP-11 mount rows. Deps: 1-1.
- **PC-20-3-2 — Agent + Agency wiring.** Mount Agent dashboard/Inventory/Viewings + `AddSellerRoleScreen` (dual-role) under `AgentShell`; `AgencyTeamScreen` + consolidated + shared inbox under `AgencyShell`. Deps: 1-1.
- **PC-20-4-1 — Admin nav consolidation.** `/admin/*` branch replacing the path-sniff; optionally convert `AdminPortal` internal nav to nested (deep-linkable) routes; session stays isolated. Deps: 1-1. Risky (auth) → review.
- **PC-20-5-1 — E2E smoke harness.** Replace the `playwright.config.ts` stub with thin specs: login→role→dashboard per persona; buyer full funnel; one error path (401→`/login`); one validation path (wizard CTA disabled when not VERIFIED). Keep thin (LITE). Deps: wiring tickets above.
- **PC-20-6-1 — Process / DoD / docs.** Make "mount into approved shell + add route guard" part of DoD for every remaining ticket: update `RUNBOOK.md`, `LITE-MODE.md`, `AGENTS.md`, and the ticket DoD template; tick resolved CARRY_FORWARD rows + seed remaining integration edges; add `### EP-20 — Flow Integration` to `WORK_GRAPH.md` and rows to `EXECUTION_ORDER.md`. Deps: none (doc-only) — land last.

### Between passes — EP-11 → EP-19 (new DoD in force)
Resume PC-11-2-1 onward. Each ticket mounts its screen into the approved shell + adds the route guard as part of DoD (e.g. PC-11-2-1 wires `/seller/leads` + `/seller/viewings`). No new orphans accrue.

### Pass 2 — after EP-19 (final sweep)
- **PC-20-9-1 — Final flow-integration sweep.** Audit EP-11→EP-19 for mount+guard completeness; close remaining CARRY_FORWARD integration edges; extend the E2E smoke harness to the now-complete journeys; full manual end-to-end across all roles. Deps: EP-11→EP-19 complete. Risky (cross-cutting) → review.

**Pass 1 build order:** 1-1 → 1-2 → 2-1 → 3-1 → 3-2 → 4-1 → 5-1 → 6-1.

## Risks

- **M1 (the one real snag) — `selfProfileId` for messaging.** `/auth/me` exposes only `user_id`. In PC-20-2-1, first try deriving the viewer's profile from the thread/`openThread` payload (no BE change). Only if impossible, make the **single permitted additive BE change**: add `profile_id` to `/auth/me`. Decide during 2-1; don't pre-commit to a BE edit.
- **Admin token-handler collision** — the shared `setUnauthorizedHandler` singleton means the two auth trees must never co-mount. The exclusive `/admin/*` route + admin outside `AuthProvider` prevents it. Don't fold admin into `useSession`.
- **Guard refetch fan-out** — react-query `staleTime` caches `/kyc/status` across guard transitions.
- **Don't invent UI** — reuse approved design screens for the 3 net-new screens (Messages list, Awaiting, NotFound). Don't lower the 80% vitest thresholds.

## Verification

- **Per ticket:** `make verify` (lint + typecheck + vitest ≥80% + build) green, real output in `docs/gates/PC-20-x-y.md`; auth/guard tickets also reviewed in `docs/reviews/`.
- **Unit:** table-driven `destinationFor()` test (every status × role); guards tested with `MemoryRouter` + mocked `useSession`/`useKycStatus`.
- **E2E smoke (PC-20-5-1):** login→home per persona; buyer funnel; 401→`/login`; wizard-CTA-disabled-when-not-VERIFIED.
- **Manual end-to-end (eyeball vs approved design, per LITE):**
  1. *Buyer:* login → search → detail → shortlist → compare → message → request viewing → appointments.
  2. *Seller:* register → role → KYC submit → **awaiting lock on re-login while pending** → (admin approves) → re-login **verified, no Start-KYC button** → create listing (gated) → my-listings status actions → availability.
  3. *Agent:* dashboard → inventory → viewings → add seller role. *Agency:* consolidated → team → shared inbox.
  4. *Admin:* `/admin` login → portal nav (isolated session) — confirm no consumer-session bleed.
  5. *Guards:* each KYC status redirects to the right path; deep-linking a guarded URL while anonymous → `/login`; re-login while pending → `/awaiting` every time.

## Critical files

- `propconnect-fe/src/App.tsx`, `propconnect-fe/src/main.tsx` — router mount + foundation rewrite.
- `propconnect-fe/src/lib/auth/AuthContext.tsx` — source of `useSession`; new `guards/` + `routing.ts` sit beside it.
- `propconnect-fe/src/features/auth/{AuthGate,AuthFlow,RoleRoutedScreen}.tsx` — auth branch (wizard stays internal; replace RoleRouted dead-end).
- `propconnect-fe/src/lib/personaNav.ts` (+ new `navPath` map) and `propconnect-fe/src/components/layout/{DashboardLayout,BuyerTopBar,AdminLayout,AuthLayout}.tsx` — shells.
- `propconnect-fe/src/lib/api/{kyc,messaging,auth}.ts` and `propconnect-fe/src/features/dashboard/DashboardHome.tsx:267` (CTA bug) + `features/messaging/MessageThread.tsx` (M1).
- `propconnect-fe/tests/App.test.tsx` — update for router.
- `docs/tickets/PC-11-2-1.md` (format template) + `docs/CARRY_FORWARD.md` / `WORK_GRAPH.md` / `EXECUTION_ORDER.md` — where EP-20 tickets/edges/DoD updates are recorded.
