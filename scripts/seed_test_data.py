#!/usr/bin/env python
"""Seed a complete, self-contained scenario for manual end-to-end testing of the COMPLETED features.

Creates (idempotent — fixed ids, re-running resets + recreates):
  * Admin (SUPER_ADMIN)        admin@propconnect.local       / Admin123!   (2FA OTP 111111 in local)
  * Verified seller (GOLD)     seller@propconnect.local      / Seller123!  -> seller dashboard, can list
  * Pending seller (SUBMITTED) pendingseller@propconnect.local/ Seller123! -> awaiting-review lock screen
  * Buyer                       buyer@propconnect.local       / Buyer123!   -> search/discovery
  * One ACTIVE, searchable listing owned by the verified seller (area "Lekki")
  * A message thread + a CONFIRMED viewing (buyer <-> verified seller) on that listing

It reuses the application's own settings / DB session / ORM models / bcrypt hasher, and mirrors the
exact rows the real-DB integration tests use, so the data is byte-for-byte compatible with the API
(`/auth/login`, `/auth/me`, `/kyc/status`, search, seller dashboard, admin portal).

Run with the project venv (from anywhere):

    propconnect-be/env/Scripts/python.exe propconnect-be/scripts/seed_test_data.py

(Use whatever the venv dir is — e.g. `venv` or `env`.) Requires `.env` with DATABASE_URL + a Postgres
that has had `alembic upgrade head` applied.
"""
from __future__ import annotations

import os
import sys
import uuid
from datetime import UTC, datetime, timedelta
from decimal import Decimal

# Resolve the backend root so `config` + `src` import and `.env` loads (read relative to cwd).
BE_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BE_ROOT)
sys.path.insert(0, BE_ROOT)

from sqlalchemy import select, text  # noqa: E402

from config.settings import settings  # noqa: E402
from src.infrastructure.db import SessionLocal  # noqa: E402
from src.infrastructure.models.auth import (  # noqa: E402
    Admin,
    AdminRole,
    AuthCredential,
    BadgeLevel,
    BadgeStatus,
    Buyer,
    ProfileStatus,
    ProfileTrustScoreCurrent,
    Seller,
    User,
    UserBadge,
)
from src.infrastructure.models.kyc import KycData, KycStatus, KycTemplate, RoleType  # noqa: E402
from src.infrastructure.models.listing import (  # noqa: E402
    AppointmentStatus,
    Currency,
    Listing,
    ListingPropertyType,
    ListingStatus,
    ListingVisibilityScore,
    PropertySizeUnit,
    ViewingAppointment,
)
from src.infrastructure.models.messaging import MessageThread  # noqa: E402
from src.infrastructure.security import BcryptHasher  # noqa: E402

NOW = datetime.now(UTC)
SUPER_ADMIN_ROLE = "SUPER_ADMIN"  # matches src/domain/admin_auth.py:level_from_role_name


_SEED_NS = uuid.UUID("1b671a64-40d5-491e-99b0-da01ff1f3341")  # fixed namespace for stable seed ids


def U(tag: str) -> uuid.UUID:
    """Deterministic seed UUID so re-runs can reset cleanly (namespaced, stable across runs)."""
    return uuid.uuid5(_SEED_NS, tag)


# --- fixed ids ----------------------------------------------------------------
ADMIN_USER = U("admin-user")
SELLER_USER, SELLER_PID = U("seller-user"), U("seller-pid")
PENDING_USER, PENDING_PID = U("pending-user"), U("pending-pid")
BUYER_USER, BUYER_PID = U("buyer-user"), U("buyer-pid")
PLAT_USER, PLAT_PID = U("plat-user"), U("plat-pid")
TEMPLATE_ID = U("kyc-template")
LISTING_ID = U("listing")
THREAD_ID = U("thread")
APPT_ID = U("appt")

# The platinum seller's 3 prior APPROVED listings (approved_by set) — clears the ≥3-approved criterion
# so a NEW wizard submission auto-publishes (PC-5-4-1). Distinct areas/coords so none duplicate-flag.
PLAT_PRIOR = [
    (U("plat-l1"), "Victoria Island", 6.430, 3.420, 120.0, 95_000_000.0),
    (U("plat-l2"), "Ikoyi", 6.450, 3.440, 200.0, 250_000_000.0),
    (U("plat-l3"), "Ikeja GRA", 6.600, 3.350, 110.0, 70_000_000.0),
]

ALL_LISTING_IDS = [LISTING_ID, *(lid for lid, *_ in PLAT_PRIOR)]
SELLER_PROFILE_IDS = [SELLER_PID, PENDING_PID, PLAT_PID]
ALL_USER_IDS = [ADMIN_USER, SELLER_USER, PENDING_USER, BUYER_USER, PLAT_USER]

CREDS = {
    "admin@propconnect.local": "Admin123!",
    "seller@propconnect.local": "Seller123!",
    "pendingseller@propconnect.local": "Seller123!",
    "buyer@propconnect.local": "Buyer123!",
    "platinumseller@propconnect.local": "Seller123!",
}


def reset(session) -> None:
    """Delete prior seed rows in FK-safe order (children -> parents). Shared admin_roles is kept."""
    stmts = [
        ("DELETE FROM messaging.message_threads WHERE id = :v", {"v": THREAD_ID}),
        ("DELETE FROM listing.viewing_appointments WHERE id = :v", {"v": APPT_ID}),
        ("DELETE FROM listing.listing_visibility_score WHERE listing_id = ANY(:v)", {"v": ALL_LISTING_IDS}),
        ("DELETE FROM listing.listings WHERE id = ANY(:v)", {"v": ALL_LISTING_IDS}),
        ("DELETE FROM kyc.kyc_data WHERE profile_id = ANY(:v)", {"v": SELLER_PROFILE_IDS}),
        ("DELETE FROM kyc.kyc_templates WHERE id = :v", {"v": TEMPLATE_ID}),
        ("DELETE FROM auth.user_badge WHERE profile_id = ANY(:v)", {"v": SELLER_PROFILE_IDS}),
        ("DELETE FROM auth.profile_trust_score_current WHERE profile_id = ANY(:v)", {"v": SELLER_PROFILE_IDS}),
        ("DELETE FROM auth.sellers WHERE id = ANY(:v)", {"v": SELLER_PROFILE_IDS}),
        ("DELETE FROM auth.buyers WHERE id = :v", {"v": BUYER_PID}),
        ("DELETE FROM auth.admins WHERE user_id = :v", {"v": ADMIN_USER}),
        ("DELETE FROM auth.auth_credential WHERE user_id = ANY(:v)", {"v": ALL_USER_IDS}),
        ("DELETE FROM auth.users WHERE id = ANY(:v)", {"v": ALL_USER_IDS}),
    ]
    for sql, params in stmts:
        session.execute(text(sql), params)
    session.commit()


def _user(session, hasher, *, uid, email, name) -> None:
    session.add(User(id=uid, cognito_user_id=uuid.uuid4(), email=email, name=name,
                     whatsapp_enabled=False, is_active=True))
    session.flush()
    session.add(AuthCredential(id=uuid.uuid4(), user_id=uid,
                               password_hash=hasher.hash(CREDS[email]), is_verified=True))
    session.flush()


def seed(session) -> None:
    hasher = BcryptHasher()

    # 1) Admin (SUPER_ADMIN) — reuse the shared role row if it already exists.
    _user(session, hasher, uid=ADMIN_USER, email="admin@propconnect.local", name="Admin")
    role = session.execute(
        select(AdminRole).where(AdminRole.name == SUPER_ADMIN_ROLE)
    ).scalar_one_or_none()
    if role is None:
        role = AdminRole(id=uuid.uuid4(), name=SUPER_ADMIN_ROLE,
                         description="Seeded for local QA.", is_system_role=True, is_active=True)
        session.add(role)
        session.flush()
    session.add(Admin(id=U("admin-profile"), user_id=ADMIN_USER, role_id=role.id,
                      profile_status=ProfileStatus.ACTIVE))

    # A KYC template the seller KycData rows reference (self-contained; random country/state ids).
    session.add(KycTemplate(id=TEMPLATE_ID, role_type=RoleType.SELLER, country_id=uuid.uuid4(),
                            version=1, metadata_fields={}, created_by=ADMIN_USER, is_active=True))

    # 2) Verified seller (KycData VERIFIED -> APPROVED + can_create_listings) + GOLD badge + trust.
    _user(session, hasher, uid=SELLER_USER, email="seller@propconnect.local", name="Test Seller")
    session.add(Seller(id=SELLER_PID, user_id=SELLER_USER))
    session.flush()
    session.add(KycData(id=U("seller-kyc"), profile_id=SELLER_PID, kyc_template_id=TEMPLATE_ID,
                        template_version=1, status=KycStatus.VERIFIED, resubmission_count=0,
                        kyc_data={}, is_approved_initially=True))
    session.add(UserBadge(id=U("seller-badge"), profile_id=SELLER_PID, badge_level=BadgeLevel.GOLD,
                          approved_by=ADMIN_USER, approved_at=NOW, status=BadgeStatus.ACTIVE))
    session.add(ProfileTrustScoreCurrent(profile_id=SELLER_PID, role="SELLER",
                                         trust_score=Decimal("80.00"), last_snapshot_date=NOW.date(),
                                         last_calculated_at=NOW))

    # 3) Pending seller (KycData SUBMITTED -> PENDING_VERIFICATION -> awaiting-review lock screen).
    _user(session, hasher, uid=PENDING_USER, email="pendingseller@propconnect.local", name="Pending Seller")
    session.add(Seller(id=PENDING_PID, user_id=PENDING_USER))
    session.flush()
    session.add(KycData(id=U("pending-kyc"), profile_id=PENDING_PID, kyc_template_id=TEMPLATE_ID,
                        template_version=1, status=KycStatus.SUBMITTED, resubmission_count=0,
                        kyc_data={}, is_approved_initially=False))

    # 3b) Platinum seller whose wizard submissions AUTO-PUBLISH (PC-5-4-1, no admin review): VERIFIED
    # KYC + PLATINUM badge + 3 prior APPROVED listings (approved_by set) + 0 rejections/disputes →
    # clears all four auto-publish criteria, so a NEW listing created in the wizard goes straight to ACTIVE.
    _user(session, hasher, uid=PLAT_USER, email="platinumseller@propconnect.local", name="Platinum Seller")
    session.add(Seller(id=PLAT_PID, user_id=PLAT_USER))
    session.flush()
    session.add(KycData(id=U("plat-kyc"), profile_id=PLAT_PID, kyc_template_id=TEMPLATE_ID,
                        template_version=1, status=KycStatus.VERIFIED, resubmission_count=0,
                        kyc_data={}, is_approved_initially=True))
    session.add(UserBadge(id=U("plat-badge"), profile_id=PLAT_PID, badge_level=BadgeLevel.PLATINUM,
                          approved_by=ADMIN_USER, approved_at=NOW, status=BadgeStatus.ACTIVE))
    session.add(ProfileTrustScoreCurrent(profile_id=PLAT_PID, role="SELLER",
                                         trust_score=Decimal("95.00"), last_snapshot_date=NOW.date(),
                                         last_calculated_at=NOW))
    for lid, area, lat, lng, size, price in PLAT_PRIOR:
        session.add(Listing(
            id=lid, title=f"{area} Apartment", description="Prior approved listing (seeded).",
            property_type=ListingPropertyType.RESIDENTIAL, status=ListingStatus.ACTIVE,
            price=price, currency=Currency.NGN, property_size=size,
            property_size_unit=PropertySizeUnit.SQ_FEET, is_auto_published=True,
            is_duplicate_flagged=False, rejection_count=0, profile_id=PLAT_PID,
            bedrooms=3, bathrooms=2, area=area, latitude=lat, longitude=lng,
            approved_by=ADMIN_USER, published_at=NOW,  # approved_by non-null => counts toward the ≥3
        ))
        session.flush()
        session.add(ListingVisibilityScore(
            id=U(f"vis-{area}"), listing_id=lid, final_visibility_score=Decimal("0.700"),
            recency_score=Decimal("0"), engagement_score=Decimal("0"),
            verification_score=Decimal("0"), quality_score=Decimal("0"), calculated_at=NOW,
        ))

    # 4) Buyer.
    _user(session, hasher, uid=BUYER_USER, email="buyer@propconnect.local", name="Test Buyer")
    session.add(Buyer(id=BUYER_PID, user_id=BUYER_USER))
    session.flush()

    # 5) ACTIVE, searchable listing owned by the verified seller.
    session.add(Listing(
        id=LISTING_ID, title="3-Bed Luxury Flat in Lekki",
        description="Spacious 3-bedroom apartment in a serviced estate with 24h power and security.",
        property_type=ListingPropertyType.RESIDENTIAL, status=ListingStatus.ACTIVE,
        price=150_000_000.0, currency=Currency.NGN, property_size=145.0,
        property_size_unit=PropertySizeUnit.SQ_FEET, is_auto_published=True,
        is_duplicate_flagged=False, rejection_count=0, profile_id=SELLER_PID,
        bedrooms=3, bathrooms=2, area="Lekki", published_at=NOW,
    ))
    session.flush()
    session.add(ListingVisibilityScore(
        id=U("vis"), listing_id=LISTING_ID, final_visibility_score=Decimal("0.800"),
        recency_score=Decimal("0"), engagement_score=Decimal("0"),
        verification_score=Decimal("0"), quality_score=Decimal("0"), calculated_at=NOW,
    ))

    # 6) An existing buyer<->seller thread + a CONFIRMED viewing on the listing (contact-reveal ready).
    session.add(MessageThread(id=THREAD_ID, listing_id=LISTING_ID,
                              buyer_profile_id=BUYER_PID, seller_profile_id=SELLER_PID))
    session.add(ViewingAppointment(
        id=APPT_ID, listing_id=LISTING_ID, buyer_id=BUYER_PID,
        start_time=NOW + timedelta(days=2), end_time=NOW + timedelta(days=2, hours=1),
        status=AppointmentStatus.CONFIRMED, sync_status=False, is_reschedule=False,
    ))

    session.commit()


def main() -> int:
    print("== PropConnect — seed test data (local QA) ==")
    print(f"DB : {settings.database_url}")
    print(f"ENV: {settings.env}\n")

    session = SessionLocal()
    try:
        session.execute(text("SELECT 1"))
    except Exception as exc:  # noqa: BLE001
        print(f"ERROR: cannot reach Postgres — {type(exc).__name__}: {exc}")
        print("Start Postgres and run `alembic upgrade head`, then retry.")
        session.close()
        return 1

    try:
        reset(session)
        seed(session)
    except Exception as exc:  # noqa: BLE001
        session.rollback()
        print(f"\nFAILED: {type(exc).__name__}: {exc}")
        return 1
    finally:
        session.close()

    otp = "111111" if settings.env == "local" else "(read from the OTP/debug log)"
    print("DONE — seeded. Accounts (all passwords as shown):\n")
    print("  ADMIN          admin@propconnect.local        / Admin123!   -> http://localhost:5173/admin  (2FA OTP " + otp + ")")
    print("  VERIFIED SELLER seller@propconnect.local       / Seller123!  -> Seller dashboard; new listings go to PENDING_REVIEW (PC-5-4-1)")
    print("  PLATINUM SELLER platinumseller@propconnect.local/ Seller123! -> new wizard listings AUTO-PUBLISH to ACTIVE (no admin review)")
    print("  PENDING SELLER  pendingseller@propconnect.local/ Seller123!  -> locked on the KYC awaiting-review screen")
    print("  BUYER           buyer@propconnect.local        / Buyer123!   -> search finds the seeded 'Lekki' listing")
    print("\nSeeded listing: '3-Bed Luxury Flat in Lekki' (ACTIVE) — search area 'Lekki'.")
    print("A buyer<->seller thread + a CONFIRMED viewing already exist on it (contact-reveal ready).")
    print("\nFE: `npm run dev` in propconnect-fe (http://localhost:5173). Login OTP for register flows: read the backend debug log.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
