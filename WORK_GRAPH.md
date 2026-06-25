# WORK_GRAPH.md

<!-- Doc-control header
Version: 1.0
Date: 2026-06-23
Owner: Bootstrap (Generator 3)
Reviewer: pending (validate dependencies at G4)
Approval: Pending
Change summary: Initial module/dependency map built from docs/tickets/ + prompts/ (19 epics, 56 stories, 59 tasks).
Linked source: docs/tickets/*, prompts/*, EXECUTION_ORDER.md
-->

Readable module + dependency map. **Not a content source** — full task detail lives in `docs/tickets/<ID>.md`; order lives in `EXECUTION_ORDER.md`. Keep this in sync as blockers resolve (overwrite stale entries; never leave contradictions).

- **Scale:** 19 epics (modules) · 56 stories · 59 combined BE+FE tasks · all Fix Version **Phase 1**.
- **Repos:** `propconnect-BE/` (FastAPI, layered — **scaffolded, gate green, committed**), `propconnect-FE/` (React+Vite, atomic — **scaffolded, gate green, committed**, Tailwind imports the shared theme), `propconnect-DESIGN/` (**approved UI placed**: theme + 41 screens + 26 components + indexes).

## Modules (Epic → Stories → Tasks)

### EP-1 — Authentication & Registration  _(Sprint 1, foundation)_
- US-1-1 Unified Registration & OTP Verification → **PC-1-1-1**
- US-1-2 Role Selection After OTP Verification → **PC-1-2-1**
- US-1-3 Login & Password Recovery → **PC-1-3-1** (Login & Session), **PC-1-3-2** (Password Recovery)

### EP-2 — Seller KYC Onboarding & Verification  _(Sprint 3)_
- US-2-1 Region Selection & KYC Template Rendering → **PC-2-1-1**
- US-2-2 KYC Document Upload & Progress Save → **PC-2-2-1**
- US-2-3 KYC Submission & Status Tracking → **PC-2-3-1**
- US-2-4 KYC Template Version Update & Grace Period Compliance → **PC-2-4-1**
- US-2-5 Seller Verification Badge Display & Upgrade Path → **PC-2-5-1**

### EP-3 — Agent & Agency KYC & Team Management  _(Sprint 3)_
- US-3-1 Individual Agent KYC Submission → **PC-3-1-1**
- US-3-2 Agency Owner KYC & Firm Registration → **PC-3-2-1**
- US-3-3 Sub-Agent Invitation & Team Management → **PC-3-3-1**
- US-3-4 Dual Role Switching — Agent & Seller → **PC-3-4-1**

### EP-4 — KYC Template Configuration  _(Sprint 2)_
- US-4-1 KYC Template Creation, Field Configuration & Deactivation → **PC-4-1-1**
- US-4-2 Template Versioning & Grace Period Activation → **PC-4-2-1**
- US-4-3 Grace Period Expiry Enforcement → **PC-4-3-1**

### EP-5 — Listing Creation & Management  _(Sprint 4)_
- US-5-1 Listing Creation via Five-Step Wizard → **PC-5-1-1**
- US-5-2 Listing State Machine & Lifecycle Management → **PC-5-2-1**
- US-5-3 Duplicate Listing Detection → **PC-5-3-1**
- US-5-4 Auto-Publish Eligibility Check → **PC-5-4-1**

### EP-6 — Search & Discovery  _(Sprint 5)_
- US-6-1 Text & Filter-Based Property Search → **PC-6-1-1**
- US-6-2 Map-Based Property Discovery → **PC-6-2-1**
- US-6-3 Saved Searches & New Listing Alerts → **PC-6-3-1**

### EP-7 — Listing Detail  _(Sprint 6)_
- US-7-1 Listing Detail Page with Trust Signals → **PC-7-1-1**
- US-7-2 Buyer Shortlist Management → **PC-7-2-1**
- US-7-3 Side-by-Side Property Comparison → **PC-7-3-1**

### EP-8 — Secure PII-Protected Messaging  _(Sprint 6)_
- US-8-1 Buyer Initiates Message Thread → **PC-8-1-1**
- US-8-2 PII Masking in Outgoing Messages → **PC-8-2-1**
- US-8-3 Contact Detail Reveal After Conditions Met → **PC-8-3-1**

### EP-9 — Viewing Appointment Scheduling  _(Sprint 7)_
- US-9-1 Buyer Viewing Request Submission → **PC-9-1-1**
- US-9-2 Seller and Agent Viewing Calendar Management → **PC-9-2-1**

### EP-10 — Payments & Monetization  _(Sprint 7)_
- US-10-1 Seller & Agent Listing Upgrade Purchase → **PC-10-1-1**
- US-10-2 Gold Badge Upgrade Fee & Eligibility → **PC-10-2-1**
- US-10-3 Buyer Optional Reservation Fee → **PC-10-3-1**
- US-10-4 Paystack Webhook Verification & Idempotency → **PC-10-4-1**

### EP-11 — Seller Dashboard  _(Sprint 8)_
- US-11-1 Seller Dashboard Overview → **PC-11-1-1**
- US-11-2 Seller Lead Inbox → **PC-11-2-1**
- US-11-3 Per-Listing Analytics → **PC-11-3-1**

### EP-12 — Agent and Agency Dashboard  _(Sprint 8)_
- US-12-1 Agent Dashboard Overview → **PC-12-1-1**
- US-12-2 Agency Owner Consolidated View → **PC-12-2-1**
- US-12-3 Shared Lead Inbox — Agency → **PC-12-3-1**
- US-12-4 Agent Inventory Management → **PC-12-4-1**

### EP-13 — Admin Portal, User Management & KYC Verification  _(Sprint 1)_
- US-13-1 Admin Login & Two-Factor Authentication → **PC-13-1-1**
- US-13-2 User Management & Account Control → **PC-13-2-1**
- US-13-3 KYC Pending Approvals Queue → **PC-13-3-1**
- US-13-4 KYC Document Review & Badge Assignment → **PC-13-4-1**

### EP-14 — Listing Moderation & Super-Admin Controls  _(Sprint 9)_
- US-14-1 Listing Review Queue & Moderation Actions → **PC-14-1-1**
- US-14-2 Super-Admin Hard Delete & Minor Edit → **PC-14-2-1**

### EP-15 — Trust Score Engine  _(Sprint 4)_
- US-15-1 Trust Score Composite Calculation → **PC-15-1-1**
- US-15-2 Trust Score Admin View and Seller Trust Tier Label → **PC-15-2-1**

### EP-16 — Fraud Detection  _(Sprint 9)_
- US-16-1 Fraud Pattern Detection → **PC-16-1-1**
- US-16-2 Smart Property Graph Admin Dashboard → **PC-16-2-1**

### EP-17 — Ranking Engine  _(Sprint 5)_
- US-17-1 Nightly FinalVisibilityScore Calculation → **PC-17-1-1**
- US-17-2 Admin Ranking Weight Configuration → **PC-17-2-1**

### EP-18 — Notifications  _(Sprint 10, cross-cutting)_
- US-18-1 In-App and Email Notifications → **PC-18-1-1**
- US-18-2 SMS Notifications — OTP and Viewing Reminders → **PC-18-2-1** (OTP SMS), **PC-18-2-2** (Opt-In SMS Viewing Reminders)

### EP-19 — Admin Reporting  _(Sprint 10)_
- US-19-1 Platform KPI Dashboard → **PC-19-1-1** (Statistics & Revenue), **PC-19-1-2** (Listing Freshness & Visibility)

### EP-20 — Flow Integration  _(inserted; connective layer across every epic)_
- US-20-1 Routing & onboarding → **PC-20-1-1** (router + per-role shells + guards), **PC-20-1-2** (KYC CTA fix + awaiting lock)
- US-20-2 Buyer discovery journey → **PC-20-2-1** (search→detail→shortlist→message→viewings + Messages thread-list)
- US-20-3 Seller / Agent / Agency wiring → **PC-20-3-1** (seller shell), **PC-20-3-2** (agent + agency shells)
- US-20-4 Admin consolidation → **PC-20-4-1** (deep-linkable admin routes)
- US-20-5 Harness & process → **PC-20-5-1** (E2E smoke harness), **PC-20-6-1** (DoD/docs)
- US-20-9 Final sweep (Pass 2, after EP-19) → **PC-20-9-1** (mount+guard audit + full-journey smoke)

## Cross-module dependencies (derived from ticket/story context — confirm at G4)
- **EP-20 Flow Integration is the connective tissue** that makes the per-feature slices navigable: it
  realises the FE↔FE navigation and BE→FE status-gating edges across EP-1…EP-19 (router + per-role shells +
  guards keyed on `/auth/me` + `/kyc/status`). Pass 1 wires what's built; every remaining ticket then
  mounts+guards as part of its DoD; Pass 2 (PC-20-9-1) audits the whole after EP-19.

- **EP-1 Auth is the foundation.** OTP-verified accounts, role selection, and JWT sessions gate every other module. PC-1-1-1 explicitly feeds role selection (EP-1) and login (EP-1/sessions).
- **EP-4 KYC Template Configuration → EP-2 & EP-3 KYC.** Seller/Agent KYC render, version, and grace-period against admin-defined templates (region selection, version-update delta re-submission, grace-period enforcement).
- **EP-13 Admin Portal → EP-2 & EP-3 KYC.** Admin queue, document review, and badge-tier assignment consume the KYC submissions and drive verification outcomes/badges.
- **EP-15 Trust Score + EP-17 Ranking → EP-6 Search & EP-7 Listing Detail.** `FinalVisibilityScore` (nightly, EP-17) ranks search results (PC-6-1-1) and the trust signals/score surface on the listing detail page (PC-7-1-1) and admin views (PC-15-2-1).
- **EP-5 Listing Creation → EP-6 Search, EP-7 Detail, EP-14 Moderation, EP-16 Fraud.** Listings, lifecycle state, and the property fingerprint feed discovery, the detail page, the moderation queue, and the fraud/property-graph analytics.
- **EP-10 Payments (Paystack) → EP-5, EP-2, buyers.** Featured-listing/slot purchases (EP-5), Gold-badge fee gated on verification (EP-2), and the optional buyer reservation fee; webhook verification + idempotency (PC-10-4-1) underpins all activations.
- **EP-8 Messaging & EP-9 Viewing → EP-5 + EP-1.** Threads are listing-linked and require verified accounts; per-thread contact reveal (PC-8-3-1) depends on verification + a confirmed viewing (EP-9).
- **EP-18 Notifications is cross-cutting.** OTP SMS (PC-18-2-1) feeds registration (EP-1); viewing reminders (PC-18-2-2) feed EP-9; in-app/email (PC-18-1-1) serve KYC outcomes, leads, moderation, etc.
- **EP-11 / EP-12 Dashboards** read listings (EP-5), leads (EP-8), and analytics; **EP-12** adds agency team structure (EP-3). **EP-19 Admin Reporting** aggregates KPIs across listings (EP-5/EP-17), revenue (EP-10), and verification.

## Affected / cross-cutting areas

- **Identity & roles** (EP-1, EP-3 dual-role, EP-13 admin) — touched by nearly every authenticated flow.
- **Verification & badges** (EP-2/EP-3/EP-4/EP-13/EP-15) — KYC + trust drive listing visibility and Gold-badge eligibility.
- **Listing data + scoring** (EP-5/EP-15/EP-16/EP-17) — feeds search, detail, dashboards, reporting.
- **Payments** (EP-10) — featured slots, badges, reservation fees; idempotent webhook activation.
- **Notifications** (EP-18) — in-app/email/SMS across registration, viewings, KYC, moderation.

## Blocked / placeholder areas

- **G4 not signed (Pending).** No feature task may start until `docs/gates/G4_SIGNOFF.md` reads **Approved** AND the user approves starting development. → all 59 tasks held.
- **Repos scaffolded ✓** — `propconnect-BE` / `propconnect-FE` built to the architecture standards, validation gate green, committed to `main`. Approved design placed in `propconnect-DESIGN` (Step 7 done); `design/index/` populated (the heavy part of `_import-design-tokens` is done — per-FE shared-component build still runs at handoff).
- **Data model pending (user-provided).** `DATABASE_SCHEMA.dbml` (canonical) is required for `_reconcile-fields` on every backend task — **the user will supply it**. Also pending: the **Postgres `DATABASE_URL`** (BE is wired to env; SQLite fallback active until provided).
- **UI placeholders → resolved at build.** Each ticket's `UI - Placeholder:` is filled per task by reusing the matching approved screen (`design/index/component-map.md`) via `_inject-ui-spec` — never invented.
- **Handoff (Phase 2) ✓ substantially done:** Ticket-QA report (`docs/traceability/TICKET_QA_REPORT.md`, 0 findings); design system imported into FE (theme + 26 components, gate green); `DESIGN_HANDOFF_MANIFEST.md` (41 screens, 0 uncovered). Remaining: standalone Gherkin suite (**LITE-skippable** — user decision); G4 human sign-off. Coverage matrix / audit log / metrics are LITE-mode optional.
