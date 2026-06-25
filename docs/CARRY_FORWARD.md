# CARRY_FORWARD.md — deferred-work ledger (append-only)

<!-- Doc-control: Version 1.0 · Date 2026-06-24 · Owner Developer.
PURPOSE: a durable, append-only index of work intentionally deferred from a completed ticket to a FUTURE
ticket/epic. Unlike STATE.md (a single overwritten snapshot), entries here are NEVER dropped until done.

PROCESS (part of the per-task loop):
1. At the START of a ticket: read this file and Ctrl-F / grep for the ticket id AND its epic id
   (e.g. "PC-5-2-1" and "EP-5"). Anything under "Target" that matches is in-scope to pick up.
2. At the END of a ticket: (a) tick any item you resolved → move it to "## Resolved"; (b) APPEND any new
   deferral as a row, keyed by the Target that should handle it.
3. Keep STATE.md's short "Carry-forward" section as the recent highlights; this file is the full history.

FORMAT: one row per deferred item. Target = the ticket/epic that should implement it (or "infra"/"ops"
for non-feature work). Source = where it was deferred from. -->

## Open

| Target | Item | Source | Notes |
|---|---|---|---|
| EP-5 / search (EP-6) | Place `VerificationBadge` on listing display; reuse `current_level` | PC-2-5-1 | badge tiers built; surface on listing cards |
| EP-8 (messaging) | Place `VerificationBadge` on message-thread header | PC-2-5-1 | reuse `current_level` |
| dispute epic | `disputes_last_60d_count` returns 0 until a dispute table exists; wire real disputes | PC-2-5-1, PC-15-1-1 | also: 180-day dispute-severity windowed sum (`dispute_score_from_severity(total)` provided) |
| EP-5 (listings) | `approved_listings_count` counts ever-approved (not live-status) — revisit semantics | PC-2-5-1 | now that listings exist |
| EP-10 (payments) | Sub-agent purchase block (`PurchaseForbiddenError` defined, no endpoint) | PC-3-3-1 | |
| EP-10 (payments) | Agency consolidated billing | PC-3-2-1 | |
| EP-12 (agency dash) | Shared agency lead inbox visibility (removal unlinks agency_id) | PC-3-3-1 | |
| EP-12 (agency dash) | Admin-initiated lead-reassignment override — actual lead movement (currently audit-only) | PC-13-2-1 | no lead table yet |
| EP-18 (notifications) | Invitation-acceptance landing page (reads token from email link) | PC-3-3-1 | |
| EP-18 (notifications) | Replace `Logging*` stubs (OTP/KYC-outcome/grace/reset/expiry-reminder) with real in-app/email/SMS | EP-1…EP-5 | many features emit via stubs |
| EP-11 (seller dash) | Mount `ListingWizard` + `TrustLevelBadge` on the seller dashboard | PC-5-1-1, PC-15-2-1 | components built standalone |
| EP-11/EP-12 | Mount `TrustLevelBadge` (seller/agent trust level) | PC-15-2-1 | |
| EP-5 (config) | Honour `auto_publish_config.random_review_percent` (sample a % of eligible listings to manual review) | PC-5-4-1 | deterministic eligibility only today |
| dispute epic | Refine auto-publish dispute/rejection-rate denominators once a real dispute table exists | PC-5-4-1 | rates computed vs total/approved listings today |
| PC-14 (moderation) | ~~Admin listing-review queue surfacing flagged duplicates for reviewer action~~ **DONE in PC-14-1-1** (queue + content checks + actions + audit) | PC-5-3-1 | shipped |
| EP-18 / EP-14 | ~~Real seller notifications on moderation outcomes~~ — **DONE in PC-18-1-1** (moderation approve/reject/edit now emit LISTING_APPROVED/REJECTED via NotificationListingModerationSender) | PC-14-1-1 | resolved |
| EP-18 (transport) | Real ESP (email) + SMS gateway not wired — `LoggingEmailSender` + `LoggingSmsGateway` log the send (no creds in kit). Swap for the confirmed provider/gateway client when creds land. Digest is sent per-event (no batched daily/weekly rollup job). Email OTP still log-only; admin 2FA OTP still uses `LoggingOtpSender` (not a phone-registration path) | PC-18-1-1, PC-18-2-1 | BLOCKED on creds |
| EP-18 (SMS reminders) | The 1h viewing reminder reuses `reminder_2h_sent_at` column + `VIEWING_REMINDER_2H` type (pre-existing PC-9-2-1 naming; window is correctly 1h) — rename when schema next touched. No role-specific (seller/agent) preferences UI yet — the buyer-facing screen drives the cross-profile opt-in via the shared `PUT /notifications/preferences`. Pre-existing: a seller-only user setting `digest_opt_in` gets a misleading echo (digest write skipped when no buyer profile) | PC-18-2-2 | behaviour correct; naming/UX follow-ups |
| EP-20 (integration) | BE capabilities intentionally left without FE (documented non-gaps): consumer **silent token refresh** via `/auth/refresh` (client logs out on 401 instead); **admin KYC-template management UI** (`/admin/kyc-templates/*` is EP-4 BE-only); **admin trigger buttons** for the cron `/run` jobs (fraud/ranking/lifecycle/grace-expiry/viewing-reminders — scheduled-only). Also: `DashboardHome` is unrouted dead code (retired) — remove it + its tests in a cleanup pass | PC-20-9-1 | safe degradations / cleanup |
| EP-19 (visibility) | Panel `_active_adjustment` is N+1 (one override lookup per listing, ×100) and `graph.manual_override` has no index on `override_type`/`target_ref` — collapse into a correlated subquery / add an index (needs a migration) at scale. A positive boost on a listing already at the 0.85 cap is silently absorbed (surface the effective post-adjustment score later). An override on a now-inactive listing leaves the last-computed final stale (not re-scored) | PC-19-1-2 | fine at admin scale |
| EP-19 (reporting) | **Search-to-Message conversion** uses `listing.listing_views` as the denominator proxy — no dedicated search-event log exists yet, so the rate is `inquiry_volume / listing_views` and can exceed 100% (threads aren't bounded by views). Add a real search-event/analytics source and a true conversion funnel. **Dispute rate** is `dispute_count / inquiry_volume` (disputes-per-inquiry base) — revisit the denominator (e.g. completed transactions) when the disputes epic matures | PC-19-1-1 | computed from current data; documented proxy |
| EP-18 (notifications) | `notify_auto_cancelled` maps to VIEWING_REJECTED (a distinct VIEWING_CANCELLED_BY_BUYER code exists if the bell UI later needs to disambiguate). Notification feed capped at 50 newest; `unread_count` materializes unread rows then len()s (no SQL COUNT); `notification_digest_preferences` has no unique constraint on profile_id (single-writer, but `scalar_one_or_none` would 500 on dupes) | PC-18-1-1 | kit-acceptable |
| EP-14 / audit | Buyer-report audit records `target_owner_id` as the reporter (reused `SqlAdminAuditLog.record` contract); also request-edit audited as REVIEWED (frozen AuditAction enum). Consider a dedicated listing-moderation audit shape | PC-14-1-1 | attributable; cosmetic |
| EP-16 / moderation | Price-anomaly content check skips listings with NULL area (equality match); broaden the comparable set (city-level fallback) | PC-14-1-1 | reasonable degradation |
| EP-14 (super-admin) | Hard-delete reason uses the reject-reason code list; add a dedicated delete-reason set. Permanent delete has no undo/restore (irreversible by design) | PC-14-2-1 | super-admin gated; reason mandatory |
| EP-16 / infra | **Wire IP/device capture into the inquiry-creation flow** (message_threads.ip_address/device_fingerprint are nullable + NULL today) — until then the gaming_cluster + circular fraud patterns are dormant on real traffic (only repeated_no_viewing fires); detection logic is in place + tested with seeded signals | PC-16-1-1 | columns + detection shipped |
| EP-16 (fraud) | Alert dedupe across runs (re-running /admin/fraud/run creates duplicate OPEN anomaly_alert rows); buyer-side GraphTrustScore (buyers have no trust row → only sellers penalised); circular detection is a same-device fan-out proxy, not a verified graph cycle | PC-16-1-1 | kit-acceptable; PC-16-2-1 dashboard consumes the flags |
| EP-16 (dashboard) | Badge downgrade does NOT write the dedicated `auth.badge_downgrade` history table — no app code writes it anywhere yet (pre-existing); a manual fraud `reason_type` would need an additive enum value (current values are threshold-automation only). Downgrade is recorded via `user_badge` revoke + `audit_trail` | PC-16-2-1 | audit-logged; history table empty |
| EP-16 (dashboard) | Suspicious Match cards show only `PENDING` duplicate_detections; CONFIRMED matches are not surfaced. Alert confirm/dismiss workflow (anomaly_alert has the columns) not built — not in AC | PC-16-2-1 | needs-review interpretation |
| EP-16 (dashboard) | Suspend from the graph dashboard resolves user_id for SELLER/AGENT only (Seller/Agent.user_id); AGENCY/other roles → user_id null + Suspend disabled. Wire agency→owner-user suspension when EP-12 lead/agency account model firms up | PC-16-2-1 | seller/agent covered |
| infra / image pipeline | Real perceptual image hashing (pHash + Hamming distance) — today image "hash" = stored media key token | PC-5-3-1 | swap token match in `domain/duplicate_detection` |
| infra / perf | Spatial pre-filter / index for the duplicate comparison set (currently scans ACTIVE+PENDING with per-listing media reads) | PC-5-3-1 | fine at kit scale |
| EP-13/EP-14 | Tier **document-criteria** hard enforcement needs a canonical document-type ↔ template-field-key map | PC-13-4-1 | currently surfaced, not blocked |
| EP-13 (hardening) | KYC-view PII-access logging via `auth.pii_access_log` | PC-13-3-1 | admin KYC reads are PII |
| EP-13 (hardening) | Multi-row reject reason-code editor (BE already accepts a list) | PC-13-4-1 | FE enhancement |
| infra / object-storage | Real image byte storage + auto-compress + watermark for listing media | PC-5-1-1 | metadata-only today |
| infra / migration | `owner_entity_type` + dedicated sale/rent columns on `listing.listings` | PC-5-1-1 | now profile_id-implicit + `property_sub_type` |
| FE enhancement | Real map-pin picker in the listing wizard (lat/long seeded today) | PC-5-1-1 | |
| EP-6 / maps (BLOCKED on creds) | Live Google Maps render + marker clustering + draw-radius-on-map (needs Google Maps API key) | PC-6-2-1 | BE radius/markers + map-placeholder + marker list shipped; live map deferred |
| EP-6 (search) | Geocode free-text location → lat/lng for radius centre (radius uses a default centre today) | PC-6-2-1 | |
| audit hardening | Fold suspend + audit-log writes into one transaction; add "cannot suspend self" guard | PC-13-2-1 | two-commit today (matches PC-13-1-1 precedent) |
| EP-15 (config) | Parameterise Trust Tier bands from `admin.trust_tier_config` (hard-coded per AC today) | PC-15-2-1 | |
| EP-15 (sub-scorers) | Behaviour-event store + engagement city/property-percentile pipelines (decay/normalise helpers exist) | PC-15-1-1 | |
| fraud module | GraphTrustScore producer (consumed read-only by the trust engine) | PC-15-1-1 | |
| EP-4 (hardening) | Partial unique index for single-active-template-per-scope; join (not N+1) in `active_regions` | PC-4-1-1 | |
| EP-2 (re-review) | Clear `flagged` / reason codes on KYC resubmission at re-review | PC-2-3-1 | |
| PC-2-4-1 (hardening) | Multi-scope `find_pending_update` selection by activating scope; >1-flagged-row DB test | PC-2-4-1 | |
| EP-1 (hardening) | Server-side access-policy enforcement; move `/auth/select-role` behind JWT | PC-1-2-1 | |
| EP-1 (hardening) | Canonical approved Reset-password screen; invalidate prior reset tokens on re-request | PC-1-3-2 | |
| EP-5 / change-tracking | Major-update detection for Recency reset (price ±2%, ≥3 new photos, status change) — today `had_major_update=False`, recency decays only | PC-17-1-1 | needs listing change history |
| engagement sub-scorer | Engagement normalisation (views/inquiries/saves in city+property over 14d, exclude self-views/repeat IPs) feeding `listing_engagement_scores` | PC-17-1-1 | ranking consumes the stored `engagement_score` |
| quality sub-scorer | Full Quality score (field completeness, photo count, video/floor-plan, ownership doc) → `listings.quality_score` | PC-17-1-1 | ranking consumes `quality_score/100` |
| ops / scheduler | Schedule `POST /admin/ranking/run` nightly | PC-17-1-1 | admin-gated + idempotent |
| EP-14 (moderation) | Set `published_at` + `expires_at` when a listing is approved → ACTIVE (30d Standard / 45d Featured) | PC-5-2-1 | lifecycle falls back to `published_at + duration` when `expires_at` null |
| ops / scheduler | Schedule `POST /listings/lifecycle/run` daily (expiry reminders + auto-expire + auto-archive) | PC-5-2-1 | endpoint is admin-gated + idempotent |
| EP-11 (seller dash) | Mount `ListingStatusActions` (pause/sold/off-market/resume) on the seller listings screen | PC-5-2-1 | component built standalone |
| EP-18 (notifications) | Replace `LoggingSavedSearchAlertSender` with real in-app/email/SMS new-listing alert delivery | PC-6-3-1 | dispatch + matching shipped; delivery is a stub |
| EP-11 (buyer dash) | Render saved-search pills on the dedicated **Buyer Dashboard** screen (today they live on the Search screen where filters are) | PC-6-3-1 | ticket says "pill toggle on the Buyer Dashboard" |
| infra / perf | Indexed SQL pre-filter for `alert_targets` (currently loads all alerts-enabled searches and matches in Python per publish) | PC-6-3-1 | fine at kit scale |
| EP-5 / wizard (uploads) | Ownership-document **upload/persist** wiring into `listing.listing_documents` (read side shipped for the detail compliance drawer; no writer yet) | PC-7-1-1 | drawer empty until uploads land |
| EP-8 (messaging) | Seller/agent **response-time** metric on the listing-detail trust card (returned `null` today — no message/inquiry store) | PC-7-1-1 | |
| EP-7 / detail | Dedicated **3D-tour** media typing (today VIDEO `external_url` carries video + 3D links) | PC-7-1-1 | |
| EP-7 / detail | Resolve **agent/sub-agent/agency** display name on the detail seller card (today resolves `Seller`→`User.name` only; agent-owned listings fall back to "Seller") | PC-7-1-1 | |
| infra / uploads | Server-side URL-scheme validation (http(s) only) when persisting listing media/doc URLs (FE `safeUrl` guards rendering today) | PC-7-1-1 | defence-in-depth |
| EP-7 / perf | Partial unique index on `buyer.buyer_favorites (buyer_profile_id, listing_id) WHERE deleted_at IS NULL` to harden shortlist idempotency under concurrency | PC-7-2-1 | revive logic prevents dupes in normal flow; per-request sessions make races low-probability |
| EP-11 (buyer dash) | Mount the `Shortlist` view + wire the dashboard "Shortlist" entry point | PC-7-2-1 | component built; lives standalone today |
| EP-7 / reference data | Amenity-name catalog so comparison + listing detail can show amenity **labels** (both show a count today; only `amenity_ids` exist) | PC-7-3-1, PC-7-1-1 | |
| EP-8 / perf | Partial unique index on `messaging.message_threads (listing_id, buyer_profile_id, seller_profile_id) WHERE deleted_at IS NULL` to harden first-message thread creation against races/double-notify | PC-8-1-1 | find/create covers normal flow |
| infra / object-storage | Real attachment byte storage + AV scan + size/count limits for message attachments (metadata-only today; `file_url` is a placeholder filename on the FE) | PC-8-1-1 | |
| EP-13 / admin moderation | Admin moderation **UI** to browse all message threads (BE `list_threads`/`open_thread` already grant admins full read access) | PC-8-1-1 | |
| EP-8 / messaging (refine) | Use KYC-approval as the canonical "verified" signal for contact reveal (active badge proxy today) | PC-8-3-1 | |
| EP-8 / messaging (product) | Decide whether crossing the reveal threshold should retroactively unmask earlier messages (send-time evaluation today) | PC-8-3-1 | |
| EP-15 / behaviour | Real BehaviorScore event store to consume the off-platform-payment flag (stub `LoggingBehaviorFlagSender` today) | PC-8-2-1 | |
| EP-13 / admin | Admin review queue + alert delivery for held (payment-solicitation) messages and PII-masking-failure alerts (stubs today) | PC-8-2-1 | |
| EP-8 / messaging (refine) | URL allow-list so legitimate links (maps/floor-plan) aren't held + BehaviorScore-flagged as payment solicitation | PC-8-2-1 | any http(s) URL held today |
| EP-7 / detail (now derivable) | Seller response-time metric can now be computed from message timestamps (`messages.created_at` inbound vs first seller reply) | PC-8-1-1, PC-7-1-1 | replaces the null on the detail trust card |
| EP-9 / scheduling | Seller **availability-slot** management + validating a viewing request against published slots; calendar (Google/Outlook) sync; 24h/2h reminders (`reminder_*`/`*_calendar_event_id`/`availability_slots` exist) | PC-9-1-1 | PC-9-2-1 |
| EP-11 (buyer dash) | Mount the `Appointments` ("Messages & Appointments") widget on the buyer dashboard | PC-9-1-1 | built standalone |
| EP-9 / scheduling (Phase 2) | Two-way external calendar (Google/Outlook) sync — out of scope per ticket; recurring/weekly availability slots (only one-off built); rename `reminder_2h_sent_at` → 1h or add a real 2h reminder; index + de-N+1 the `due_reminders` query | PC-9-2-1 | |
| EP-11 (seller dash) | Mount the `AvailabilityManager` + a seller viewing inbox (confirm/reschedule/decline) on the seller dashboard | PC-9-2-1 | components/endpoints built |
| EP-17 / ranking | Homepage **carousel** nightly recalc for Gold/Platinum sellers with a Featured listing (featured + badge state is set; the carousel selection job is the nightly recalc) | PC-10-1-1 | |
| EP-5 / wizard | Wire the payments `granted_slot_count` into the listing-wizard free-tier cap server-side (replacing the per-submit `has_paid_slot` flag) | PC-10-1-1, PC-5-1-1 | slots recorded; wizard still uses the flag |
| EP-10 (payments) | Real Paystack client (live init + verify) replacing the stub; PDF receipt generation (path stamped, no file yet); featured-expiry sweep (clear `is_featured` after `featured_valid_until`) | PC-10-1-1 | live charging stubbed (no creds) |
| EP-10 (payments) | Receipts/PurchaseUpgradeButton mounted on the seller dashboard | PC-10-1-1 | built standalone |
| EP-10 (payments) | Gold annual-fee **renewal/expiry** (a year after payment, eligibility lapses) | PC-10-2-1 | one-off eligibility today |
| EP-2/EP-13 (KYC→badge) | Assign the Gold `UserBadge` on admin KYC approval **for a fee-paid (Gold-eligible) seller** — wire the payments `is_gold_eligible` gate into the admin badge-assignment flow | PC-10-2-1 | payment marks eligibility; admin assignment is the existing flow |
| EP-7 / detail | Mount the `ReservationPanel` (optional reserve + premium report) on the buyer listing detail page | PC-10-3-1 | built standalone |
| EP-10 (payments) | Listing-level reservation lock / single-active-reservation rule; real premium title-report generation; reservation/report amounts → config | PC-10-3-1 | reservation is a per-(buyer,listing) SUCCESS txn today |
| ops / CI | Ensure the payments **integration** test (real-DB webhook redelivery idempotency) is not silently skipped in CI — the unit suite stays green DB-less but the real FOR-UPDATE lock path needs Postgres | PC-10-4-1 | gate ran with Postgres reachable |
| EP-11 / KYC | Populate the seller-dashboard KYC panel `required_fields` with the exact missing-field diff vs the active template (PC-2-4-1 template-reconcile) — empty today | PC-11-1-1 | panel shows score%/grace/action; field list deferred |
| EP-11 (seller dash) | Mount the dashboard's companion components into the shell: ListingWizard, ListingStatusActions, AvailabilityManager + viewing inbox, Receipts/PurchaseUpgradeButton, GoldUpgrade, TrustLevelBadge (all built standalone) | PC-11-1-1 | overview endpoint + SellerDashboard shipped |
| process / review | **Re-run the automated separate-context code-review for PC-11-1-1** — the subagent hit a transient 529 outage during the task; a self fresh-eyes pass was done instead | PC-11-1-1 | gate notes this |
| test infra | **Fix 3 shared-DB integration tests now failing on the local Postgres (date drift + accumulated data), unrelated to feature code:** (a) `test_listing_lifecycle_db` seeds relative to real `datetime.now()` but runs on a `FixedClock` → seed relative to the clock; (b) `test_kyc_template_db` (×2) asserts **global** region set-equality → scope to seeded rows / clean stray `Nigeria`/`''` regions; (c) `test_admin_auth_db` collides on a leftover `SUPER_ADMIN` role → idempotent seed / orphan cleanup | PC-11-2-1 | gate PC-11-2-1 documents these 4 as pre-existing, not regressions (PC-11-1-1 gate was 602/0) |
| EP-8 perf | Batched-query pass: the seller lead inbox + `_to_thread_view` run a per-thread `reveal_allowed` (3 queries) + title/buyer/senders/last-activity (N+1). De-N+1 with joins/aggregates later | PC-11-2-1 | consistent with pre-existing per-thread style |
| EP-8 product | Decide whether the **seller** name should also be masked from the buyer pre-reveal (today only buyer-name is masked in `_to_thread_view`; seller is a verified pro on a public listing). If symmetric, mask `seller_name` too | PC-11-2-1 | buyer-name masking shipped |
| EP-11 (seller dash) | Lead-inbox enhancements: per-lead unread badge + status filter tabs (New/In Progress/Responded) | PC-11-2-1 | base inbox + reply (via shared MessageThread) shipped |
| EP-8 / product | `total_inquiries` (per-listing analytics) counts a thread whose only message is held/deleted (a thread = an inquiry). Decide whether held-only threads should be excluded | PC-11-3-1 | accepted as a thread=inquiry decision for now |
| EP-8 / perf | `SqlListingViewRepository.record` re-queries the buyer profile on every listing-detail GET (extra round-trip); also the analytics `_response_deltas` does a per-thread message query (N+1). De-N+1 if detail/analytics become hot | PC-11-3-1 | best-effort write; consistent with per-thread style |
| EP-11 (seller dash) | Mount the per-listing analytics from the real **My Listings** management panel once it's built (today `/seller/analytics` has its own listing picker) | PC-11-3-1 | analytics shipped with a self-contained picker |
| EP-11/EP-12 (dashboards) | Shared fix for both seller + agent dashboards: `in_grace` is True even when `grace_period_ends_at` is already past (stale grace row still renders countdown); and `verified` counts an ACTIVE badge without a time-expiry filter (a past-`expires_at` badge shows Verified yet doesn't unlock contact reveal). Make both expiry-aware | PC-12-1-1 | parity behavior across dashboards, not a regression |
| EP-8 / perf | De-N+1 the per-thread lead query shared by the seller lead inbox + agent dashboard leads (per-row title/buyer/messages/reveal lookups) | PC-12-1-1 | bounded by the 25-lead cap |
| EP-12 (agent/agency) | Lead priority/SLA tuning: thresholds (HOT ≤24h / WARM ≤7d) are derived heuristics — revisit against product's lead-scoring intent; surface full leads list (capped at 25 on the overview) | PC-12-1-1 | derived from message recency; no stored priority |
| EP-12 / FE | Agent inventory shows the **Agency** context option unconditionally (relies on a server 403); the ticket wants it shown only when associated with an approved agency — needs an agency-eligibility signal/endpoint | PC-12-4-1 | server-authoritative for now |
| EP-12 (edit gating) | `owner_profile_ids` edit path doesn't re-check agency ACTIVE — a sub-agent can still EDIT existing agency drafts if the agency is later suspended (the create-context gate IS active-checked). Decide whether suspension should freeze edits | PC-12-4-1 | create path correctly gated |
| EP-12 / FE | Dedicated **SUB_AGENT** FE role + shell — the shared inbox is mounted under the AGENT shell today (`/agent/shared-inbox`); backend gates non-sub-agents with 403 | PC-12-3-1 | best-effort mount; no FE sub-agent role exists |
| EP-12 (shared inbox) | Snooze is cosmetic — make snoozed leads filter/sort (and treat past-due `snooze_until` as un-snoozed); add server-side future-validation on `snooze_until` | PC-12-3-1 | Phase-1 "snooze option" shipped (client sends now+4h) |
| EP-12 (agency dash) | Agency-wide **distinct** unique-views total (today the consolidated total sums per-sub-agent reach → a buyer viewing two sub-agents counts twice; FE labels it "Total views"); also show a reason on the per-sub-agent "Manual review" badge when auto-publish is globally disabled | PC-12-2-1 | metrics correct per sub-agent; aggregate is sum-of-reach |
| test infra | Pytest must run from `propconnect-be/` so `.env` loads the Postgres URL; otherwise the engine falls back to SQLite and real-DB integration tests **error instead of skipping** (the `SELECT 1` skip-guard passes on SQLite). Harden the fixture to assert a Postgres dialect (skip if not) | PC-12-2-1 | observed a transient wrong-CWD SQLite fallback this session |
| PC-20-4-1 (admin) | Give the admin tree its own axios instance + scoped unauthorized handler/token (the `api` client + `setUnauthorizedHandler`/`setAuthToken` are module-global singletons shared with the consumer tree) | PC-20-1-1 (review F3) | routes are exclusive + admin uses no react-query → no live collision today; query caches already isolated per branch |
| PC-20-1-2 | Rework `DashboardHome` CTA to key off live `/kyc/status` (not `access.kyc_form`) and drop the now-unreachable `UPDATE_REQUIRED`/`onUpdateKyc` branch | PC-20-1-1 (review F4) | foundation routes the dashboard to VERIFIED-only |
| PC-20-* (shells) | Replace shells' hardcoded `DASH_NOTIFS`/`BUYER_NOTIFS` with live notification data (EP-18) | PC-20-1-1 | deferred to keep the foundation small |
| EP-20 (closes existing rows) | The orphan-mount rows above (ListingWizard/TrustLevelBadge/ListingStatusActions/AvailabilityManager+viewing inbox/Receipts/Shortlist) are realised by EP-20 wiring tickets (PC-20-2-1 buyer; PC-20-3-1 seller; PC-20-3-2 agent/agency) — tick each Resolved as it lands | PC-20-1-1 | router + per-role shells now exist to mount into |

## Resolved

| Target | Item | Source | Resolved by |
|---|---|---|---|
| EP-11 (seller dash) | Mount `ListingWizard` + `TrustLevelBadge` (+ Receipts/GoldUpgrade, AvailabilityManager) into the seller surface | PC-5-1-1, PC-15-2-1, PC-9-2-1, PC-10-1-1, PC-11-1-1 | **PC-20-3-1** (SellerShell mounts wizard/availability/payments/badges) |
| EP-11 (buyer dash) | Mount the `Shortlist` view + buyer dashboard entry point | PC-7-2-1 | **PC-20-2-1** (BuyerShell → /buyer/shortlist) |
| EP-11 (buyer dash) | Mount the `Appointments` widget for the buyer | PC-9-1-1 | **PC-20-2-1** (BuyerShell → /buyer/viewings) |
| EP-20 | Build the missing Messages thread-list + resolve `selfProfileId` without a BE change | PC-8-1-1, PC-20-1-1 | **PC-20-2-1** (`Messages` + `MessageThread.selfRole` derives from the thread) |
| EP-20 | The KYC "Start KYC" CTA showing for verified/pending sellers | PC-20-1-1 (review F4) | **PC-20-1-2** (static CTA removed; live `/kyc/status` guard table drives KYC entry) |
| _(still open, partial)_ | `ListingStatusActions` host (My Listings list) + seller viewing inbox remain `SectionPlaceholder` slots (**lead inbox now mounted — PC-11-2-1**) | PC-5-2-1, PC-9-2-1 | partial — placeholders by PC-20-3-1; My Listings + viewing inbox → EP-11; lead inbox DONE |
| PC-13-2-1 | Per-request `is_active` re-check + suspend revokes sessions | PC-1-3-1 | PC-13-2-1 (suspend sets is_active=false + revokes sessions) |
| PC-13-1-1 | FE refresh/return-to-login on 401 | PC-1-3-1 | PC-13-1-1 (`setUnauthorizedHandler`) |
| PC-15-1-1 | Trust Score DNA populated (was null) | PC-13-2-1 | PC-15-1-1 composite engine |
| PC-13-x | Agency-review admin UI / admin KYC review surface | PC-3-2-1 | PC-13-1-1…13-4-1 |
| PC-5-3-1 | Duplicate listing detection via property fingerprint at submission | PC-5-1-1 | PC-5-3-1 (geo<50m + size<10% + image-hash; flags + routes to review) |
| PC-5-4-1 | Auto-publish eligibility evaluation on submit | PC-5-1-1, PC-5-3-1 | PC-5-4-1 (Gold+/dispute<2%/rejection<5%/≥3 approved; dup-flag → flagged; eligible → ACTIVE + published_at/expires_at) |
| PC-6-1-1 | Buyer search filters to ACTIVE (`is_searchable`) + orders by FinalVisibilityScore; badge on cards | PC-5-2-1, PC-17-1-1, PC-2-5-1 | PC-6-1-1 (search excludes non-ACTIVE, default-ranks by final_visibility_score, cards carry badge_level) |
| PC-10-1-1 | Featured-listing 45-day duration + NGN 2,000 additional-slot purchase (Paystack) | PC-5-1-1, PC-5-2-1 | PC-10-1-1 (initiate + HMAC-verified webhook → Featured 45d / slot granted + receipt; Paystack stubbed on creds) |
