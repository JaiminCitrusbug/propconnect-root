# Design Handoff Manifest (G3 convergence record)

- Token source: `propconnect-DESIGN/theme/theme.css` + `theme/tailwind.theme.js` (imported into `propconnect-FE`) — approved 2026-06-23
- Component inventory: `propconnect-DESIGN/src/components/` (26 shared components: 22 `ui/` + 4 `layout/`), imported to `propconnect-FE/src/components/`
- Field / component indexes: `design/index/screen-fields.md`, `design/index/component-map.md`
- Last updated: 2026-06-23

> The approved design covers all six personas (auth, buyer, seller, agent, agency, admin) + shared. The map below pairs each approved screen with the user story / ticket it serves. **Convergence = "converged"** where an approved screen exists for the ticket's UI; exact field-by-field agreement is confirmed per backend task via `_reconcile-fields` (needs `DATABASE_SCHEMA.dbml`, provided at development start) and per frontend task via `_inject-ui-spec`. "UI spec injected? = no" everywhere — injection is a per-task development step, not done at handoff.

## Screen → Ticket map

| Approved screen (`propconnect-DESIGN/src/screens/`) | Maps to US | Ticket(s) | UI spec injected? | Convergence |
|---|---|---|---|---|
| `auth/Register.tsx` | US-1-1 | PC-1-1-1 | no | converged |
| `auth/VerifyOtp.tsx` | US-1-1 | PC-1-1-1 | no | converged |
| `auth/RoleSelection.tsx` | US-1-2 | PC-1-2-1 | no | converged |
| `auth/Login.tsx` | US-1-3 | PC-1-3-1, PC-1-3-2 | no | converged |
| `seller/Kyc.tsx` | US-2-1…2-4 | PC-2-1-1, PC-2-2-1, PC-2-3-1, PC-2-4-1 | no | converged |
| `seller/Badges.tsx` | US-2-5 | PC-2-5-1 | no | converged |
| `seller/Wizard.tsx` | US-5-1 | PC-5-1-1 | no | converged |
| `seller/Listings.tsx` | US-5-2 | PC-5-2-1 | no | converged |
| `seller/Dashboard.tsx` | US-11-1 | PC-11-1-1 | no | converged |
| `seller/Leads.tsx` | US-11-2 | PC-11-2-1 | no | converged |
| `seller/Analytics.tsx` | US-11-3 | PC-11-3-1 | no | converged |
| `seller/Payments.tsx` | US-10-1, US-10-2 | PC-10-1-1, PC-10-2-1 | no | converged |
| `agent/Kyc.tsx` | US-3-1 | PC-3-1-1 | no | converged |
| `agent/DualRole.tsx` | US-3-4 | PC-3-4-1 | no | converged |
| `agent/Dashboard.tsx` | US-12-1 | PC-12-1-1 | no | converged |
| `agent/Inventory.tsx` | US-12-4 | PC-12-4-1 | no | converged |
| `agency/Kyc.tsx` | US-3-2 | PC-3-2-1 | no | converged |
| `agency/Team.tsx` | US-3-3 | PC-3-3-1 | no | converged |
| `agency/Dashboard.tsx` | US-12-2 | PC-12-2-1 | no | converged |
| `agency/Inbox.tsx` | US-12-3 | PC-12-3-1 | no | converged |
| `buyer/Search.tsx` | US-6-1, US-6-2, US-6-3 | PC-6-1-1, PC-6-2-1, PC-6-3-1 | no | converged |
| `buyer/Dashboard.tsx` | US-6-3 | PC-6-3-1 | no | converged |
| `BuyerListingDetail.tsx` | US-7-1, US-10-3 | PC-7-1-1, PC-10-3-1 | no | converged |
| `buyer/Shortlist.tsx` | US-7-2 | PC-7-2-1 | no | converged |
| `buyer/Compare.tsx` | US-7-3 | PC-7-3-1 | no | converged |
| `buyer/Messages.tsx` | US-8-1 | PC-8-1-1 | no | converged |
| `buyer/Viewings.tsx` | US-9-1 | PC-9-1-1 | no | converged |
| `shared/Conversation.tsx` | US-8-1, US-8-2, US-8-3 | PC-8-1-1, PC-8-2-1, PC-8-3-1 | no | converged |
| `shared/ViewingsCalendar.tsx` | US-9-2 | PC-9-2-1 | no | converged |
| `admin/AdminLogin.tsx` | US-13-1 | PC-13-1-1 | no | converged |
| `admin/AdminDashboard.tsx` | US-19-1 | PC-19-1-1, PC-19-1-2 | no | converged |
| `admin/Users.tsx` | US-13-2 | PC-13-2-1 | no | converged |
| `admin/KycQueue.tsx` | US-13-3 | PC-13-3-1 | no | converged |
| `admin/KycReview.tsx` | US-13-4 | PC-13-4-1 | no | converged |
| `admin/Templates.tsx` | US-4-1 | PC-4-1-1 | no | converged |
| `admin/TemplateEditor.tsx` | US-4-1, US-4-2 | PC-4-1-1, PC-4-2-1 | no | converged |
| `admin/Moderation.tsx` | US-14-1, US-14-2 | PC-14-1-1, PC-14-2-1 | no | converged |
| `admin/Trust.tsx` | US-15-2 | PC-15-2-1 | no | converged |
| `admin/Graph.tsx` | US-16-2 | PC-16-2-1 | no | converged |
| `admin/Ranking.tsx` | US-17-2 | PC-17-2-1 | no | converged |
| `admin/Notifications.tsx` | US-18-1 | PC-18-1-1 | no | converged |

## Backend-only tickets (no dedicated screen by design — UI placeholder is legitimately empty)

These implement engines / jobs / webhooks / background logic; their user-facing surface (if any) is an admin screen already listed above. **Not** design gaps.

| Ticket | US | Why no screen |
|---|---|---|
| PC-4-3-1 | US-4-3 | Grace-period expiry enforcement (backend rule; surfaced in seller KYC) |
| PC-5-3-1 | US-5-3 | Duplicate detection (backend; surfaced in Wizard/Listings) |
| PC-5-4-1 | US-5-4 | Auto-publish eligibility (backend rule) |
| PC-10-4-1 | US-10-4 | Paystack webhook verification + idempotency (server-side) |
| PC-15-1-1 | US-15-1 | Trust Score composite calculation (engine; admin view = Trust.tsx) |
| PC-16-1-1 | US-16-1 | Fraud pattern detection (engine; admin view = Graph.tsx) |
| PC-17-1-1 | US-17-1 | Nightly FinalVisibilityScore job (admin config = Ranking.tsx) |
| PC-18-2-1, PC-18-2-2 | US-18-2 | SMS OTP / viewing-reminder channels (backend delivery) |

## Uncovered (needs design, do not invent)

| Ticket needing UI | User story | Status |
|---|---|---|
| — | — | **None identified.** Every user-facing ticket maps to an approved screen; backend-only tickets are listed above. |

> Per-task, `_inject-ui-spec` re-confirms the matching approved screen before building; if any ticket turns out to need UI with no approved screen, it is flagged Uncovered and sent back to design — never invented. Exact field reconciliation per ticket runs in development (`_reconcile-fields`) once `DATABASE_SCHEMA.dbml` is provided.
