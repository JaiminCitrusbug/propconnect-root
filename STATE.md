# STATE.md — single snapshot

<!-- Doc-control: Version 57.0 · Date 2026-06-25 · Owner Developer. ONE current snapshot for a single developer — overwrite, never append. Order: EXECUTION_ORDER.md. Map: WORK_GRAPH.md (static). Loop: RUNBOOK.md / LITE-MODE.md. -->

Single current snapshot for a **single developer**, building feature-by-feature from `EXECUTION_ORDER.md`. Overwrite at each sync point; never append.

- **Mode:** one developer; repos `propconnect-be` + `propconnect-fe` (each its own git repo, remote `JaiminCitrusbug/propconnect-{be,fe}`, branch `single-system`); one Postgres. LITE mode. **Autonomous loop:** build feature-by-feature, gate-green + review + docs, then commit+push per task. **The user has been directing ticket-by-ticket ("continue"); honour that over the full autonomous run.**
- **Git:** ✅ per-repo `core.sshCommand` uses `~/.ssh/chills_github`. Loop per ticket: implement → `git add .` → commit (msg = ticket id) → `git push origin single-system`. `.env` gitignored. Root is not a repo (so the `.md` trackers + `docs/` are local-only, not pushed — by design). **Commit messages: avoid embedded double-quotes in the here-string body (PowerShell splits them — broke a FE commit once); use ASCII arrows (->).**
- **⚠ Tooling note:** run `pytest` / `alembic` / `python -c` from `propconnect-be/` (Push-Location) so `.env` loads the Postgres URL — otherwise the engine falls back to **SQLite** and real-DB integration tests ERROR. Full BE suite ≈ 2.5 min.
- **⚠ FE test note:** for an on-mount fetch that rejects, assert the error banner via `await waitFor(() => expect(getByText(...)))` rather than `await findByText(...)` (avoids an unhandled-rejection test failure). Full FE suite occasionally flakes one buyer-journey test under parallel load — passes in isolation / on re-run.
- **Database / migrations:** ✅ Postgres `localhost:5432` (`propconnect_local`, PG 17.5). **Alembic head = `e4f5a6b7c8d9`**. `alembic check` → no drift. PC-16-2-1 / all EP-18 / all EP-19 added **no migration**. Additive only; prod frozen. **Run `alembic upgrade head` on a fresh DB.**
- **Completed (gated + pushed):** EP-1 + EP-4 BE + all EP-2 + all EP-3 + all EP-13 + all EP-15 + all EP-5 + all EP-17 + all EP-6 + all EP-7 + all EP-8 + all EP-9 + all EP-10 + **EP-20 Pass 1** + **all EP-11** + **all EP-12** + **all EP-14** + **all EP-16** + **all EP-18** + **all EP-19**. Plus CORS + local-OTP infra.
- **Last task done:** **PC-19-1-2** (Listing Freshness & Visibility Panel) — ✅ **gate green + separate-context review CLEAR**. BE **765 passed** (3 unrelated pre-existing failures, below); FE **334 passed** (tsc/eslint/build clean). `GET /admin/visibility/panel` (admin-only) → per-listing freshness (Recency) + FinalVisibilityScore breakdown + current manual adjustment. `POST /admin/visibility/{id}/adjust` → manual boost/suppress within `[-0.5, 0.5]` (out-of-bounds→400 before any write; missing listing→404; audit-logged). Adjustment stored as `graph.manual_override` (override_type `VISIBILITY_ADJUST`, supersedes prior active → exactly one); **reflected at the next display cycle** — `RankingService.run_nightly` reads the active override into `ListingInputs.manual_adjustment` and folds it into the recomputed FinalVisibilityScore via `apply_manual_adjustment` (clamped [0, 0.85]; recomputed from base each run → no compounding). FE `VisibilityPanel` at `/admin/visibility`, linked from AdminPortal. **No migration** (reuses `listing_visibility_score` + `graph.manual_override`). Review fixed M1 (panel query now uses `starts_at <= now()` to match the nightly); M2 (N+1/no index) + N1 (cap saturation) carried forward. Evidence: `docs/gates/PC-19-1-2.md`, `docs/reviews/PC-19-1-2.md`. **Committed + pushed:** BE `2808ff8`, FE `add4be8` on `single-system`.
- **⚠ 3 unrelated pre-existing integration failures** (shared local-Postgres pollution; NOT regressions): `test_admin_auth_db`, `test_kyc_template_db` ×2. None touch feature code. → carry-forward.
- **Earlier:** all EP-19 (PC-19-1-1 platform stats+revenue; PC-19-1-2 freshness/visibility); all EP-18; all EP-16; all EP-14/EP-12/EP-11; EP-20 Pass 1; all EP-10/EP-9/EP-8/EP-7/EP-6/EP-17/EP-5/EP-15/EP-13/EP-3/EP-2, EP-4 BE, EP-1.
- **Next task:** **EXECUTION_ORDER.md PC-20-9-1 (EP-20 Pass 2 — final flow-integration sweep)** — the LAST ticket (listed near the top of the table, runs AFTER EP-19). Read its row + ticket + grep `docs/CARRY_FORWARD.md`. It is a mount+guard audit + full-journey smoke across all built epics (not a new feature). After it, the build is complete.
- **Blocked:** none.
- **Carry-forward (recent highlights — full ledger in `docs/CARRY_FORWARD.md`):**
  - **EP-19 (visibility):** panel N+1 + no index on `graph.manual_override`; boost saturates at 0.85 cap silently; override on inactive listing leaves stale final.
  - **EP-19 (reporting):** Search→Message uses `listing_views` proxy (can exceed 100%); dispute rate per-inquiry.
  - **EP-18 (transport):** email/SMS are logging stubs (no creds); email OTP log-only; admin 2FA OTP still `LoggingOtpSender`.
  - **test infra:** fix the 3 pre-existing shared-DB integration tests; harden the real-DB fixture to assert a Postgres dialect; FE buyer-journey parallel-run flake.
  - **Perf/infra:** partial unique indexes; real pHash; Google Maps key (BLOCKED on creds).
- **Last updated:** 2026-06-25 — PC-19-1-2 done (gate green + review CLEAR; no migration; EP-19 complete). Next = PC-20-9-1 (EP-20 Pass 2 final integration sweep, LAST ticket).

## Phase status
- **Phase 1 (Setup):** ✅  **Phase 2 (Handoff):** ✅ (G4 Approved).
- **Phase 3 (Build):** ▶ Done: EP-1, EP-4 BE, all EP-2, all EP-3, all EP-13, all EP-15, all EP-5, all EP-17, all EP-6, all EP-7, all EP-8, all EP-9, all EP-10, **EP-20 Pass 1**, **all EP-11**, **all EP-12**, **all EP-14**, **all EP-16**, **all EP-18**, **all EP-19**. ▶ Last: **EP-20 Pass 2 (PC-20-9-1)** — final flow-integration sweep.

## Gate state (in-progress / blocked tasks only)
_None in progress — PC-19-1-2 complete; gate green + separate-context review CLEAR. 3 unrelated pre-existing integration failures carried forward for a test-isolation fix._
