# Screen → data fields (backend reference)

Per the hand-off contract: development reconciles these fields against the data model **before** building
each API, so "the screen shows a field the API doesn't return" is caught early.

## Buyer Listing Detail — US-7-1, US-10-3 · `src/screens/BuyerListingDetail.tsx`

**Displays (read):**
- listing: `id`, `title`, `area`, `city`, `type`, `status`, `price`, `updated`, `imageCount`
- specs: `beds`, `baths`, `sizeSqm`, `yearBuilt`
- `amenities[]`
- `description`
- `compliance[]`: `{ label, file }` — downloadable PDFs, shown only if uploaded
- seller: `name`, `badge` (standard|gold|platinum), `kycVerified`, `avgResponse`, `trustTier` (High|Medium|Low)
- `reservationFee`

**Captures / actions (wired in development):**
- Message seller → opens/creates a thread (US-8-1)
- Request a viewing → appointment request (US-9-1)
- Save to shortlist (US-7-2)
- Optional reservation → Paystack (US-10-3)

**States:** `default` · `withdrawn/sold` (shows unavailability banner + Similar Properties) ·
`fraud-flagged` (soft-block caution).

**Trust/PII rules surfaced:** contact details masked until both parties verified AND a confirmed viewing
exists in-thread (US-8-3); "only transact via PropConnect" notice.

## Auth flow — `src/screens/auth/`

### Register — US-1-1 · `Register.tsx`
- Captures: `fullName`, `emailOrPhone` (unique), `password`
- Rules surfaced: uniqueness; 6-digit OTP / 10-min validity; 60s resend cooldown; 5 wrong → 30-min lock
- States: `default` · `duplicate` (contact already registered error)

### Verify OTP — US-1-1 · `VerifyOtp.tsx`
- Captures: 6-digit `otp`; reads `contact` (masked email/phone)
- States: `default` (filled) · `expired` (warning + request new code) · `locked` (30-min lock, Verify disabled)

### Role selection — US-1-2 · `RoleSelection.tsx`
- Captures: `role` ∈ { Buyer, Seller, Agent }; Agency Owner entry
- Surfaced: Buyer = instant access; Seller/Agent = KYC → Pending Verification; Agent may add Seller role later

### Login — US-1-3 · `Login.tsx`
- Captures: `emailOrPhone`, `password`; forgot-password `contact`
- States: `default` · `invalid` (non-revealing error) · `suspended` (suspension notice) · forgot-password modal
- Rule surfaced: reset never reveals whether a contact exists

## Admin console — `src/screens/admin/`

### Admin login — US-13-1 · `AdminLogin.tsx`
- Captures: `email`, `password`, `2faCode` (mandatory)
- States: `default` · `denied` (2FA skipped → access denied)
- Surfaced: separate portal; Admin vs Super-Admin permissions; actions audit-logged

### Platform KPI dashboard — US-19-1 · `AdminDashboard.tsx`
- Displays: KPIs (total users, active listings, pending moderation, flagged); Platform statistics
  (verified-by-tier, inquiry volume 7d, Search→Message conversion, dispute count/rate); Revenue breakdown
  (featured, verification-upgrade, additional-slot fees + total); Listing freshness & visibility (per-listing
  freshness, FinalVisibilityScore, manual boost/suppress within ±0.10)
- Actions: Boost / Suppress (within bounds); Configure ranking weights
