#!/usr/bin/env python
"""Interactive admin creator for local QA (PropConnect).

There is no in-app flow to create the first admin, so this seeds one directly. It:
  1. creates (or reuses) an ``auth.users`` row,
  2. attaches a verified + active ``auth.auth_credential`` (so password login works),
  3. attaches an active ``auth.admins`` row — with the ``SUPER_ADMIN`` role => Super-Admin,
     or no role => plain Admin.

It reuses the application's own settings, DB session, ORM models and bcrypt hasher, so the
created account is byte-for-byte compatible with the live ``/admin/auth/login`` flow.

Run with the project venv (from anywhere):

    propconnect-be/env/Scripts/python.exe propconnect-be/scripts/create_admin.py

Then log in at  http://localhost:3000/admin  — in local env the mandatory 2FA OTP is 111111.
"""
from __future__ import annotations

import os
import sys
import uuid
from getpass import getpass

# Resolve the backend root so `config` + `src` import and `.env` (read relative to the cwd by
# pydantic-settings) loads correctly, no matter where this script is invoked from.
BE_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BE_ROOT)
sys.path.insert(0, BE_ROOT)

from sqlalchemy import select  # noqa: E402

from config.settings import settings  # noqa: E402
from src.infrastructure.db import SessionLocal  # noqa: E402
from src.infrastructure.models.auth import (  # noqa: E402
    Admin,
    AdminRole,
    AuthCredential,
    ProfileStatus,
    User,
)
from src.infrastructure.security import BcryptHasher  # noqa: E402

SUPER_ADMIN_ROLE = "SUPER_ADMIN"  # matches src/domain/admin_auth.py:level_from_role_name


def _prompt(label: str, *, required: bool = True, default: str | None = None) -> str:
    suffix = f" [{default}]" if default else ""
    while True:
        val = input(f"{label}{suffix}: ").strip()
        if not val and default is not None:
            return default
        if val or not required:
            return val
        print("  -> required, please enter a value.")


def _prompt_password() -> str:
    while True:
        try:
            pw = getpass("Password: ")
            pw2 = getpass("Confirm password: ")
        except Exception:  # noqa: BLE001 - non-tty: fall back to visible input
            pw = input("Password (visible): ").strip()
            pw2 = input("Confirm password (visible): ").strip()
        if not pw:
            print("  -> password required.")
        elif pw != pw2:
            print("  -> passwords do not match, try again.")
        elif len(pw) < 8:
            print("  -> use at least 8 characters.")
        else:
            return pw


def _prompt_yes_no(label: str, *, default: bool = False) -> bool:
    hint = "Y/n" if default else "y/N"
    val = input(f"{label} [{hint}]: ").strip().lower()
    return default if not val else val in ("y", "yes")


def main() -> int:
    print("== PropConnect - create admin (local QA) ==")
    print(f"DB : {settings.database_url}")
    print(f"ENV: {settings.env}\n")

    name = _prompt("Full name", default="Admin User")
    email = _prompt("Email").lower()
    if "@" not in email:
        print("ERROR: that does not look like an email address.")
        return 1
    password = _prompt_password()
    is_super = _prompt_yes_no("Make this a SUPER_ADMIN?", default=True)

    pwd_hash = BcryptHasher().hash(password)

    session = SessionLocal()
    try:
        # 1) user — reuse if the email is already registered, else create.
        user = session.execute(
            select(User).where(User.email == email, User.deleted_at.is_(None))
        ).scalar_one_or_none()
        if user is None:
            user = User(
                id=uuid.uuid4(),
                cognito_user_id=uuid.uuid4(),  # unused locally; production uses AWS Cognito
                email=email,
                name=name,
                whatsapp_enabled=False,
                is_active=True,
            )
            session.add(user)
            session.flush()
            print(f"  + created user {user.id}")
        else:
            user.is_active = True
            if name:
                user.name = name
            print(f"  ~ reusing existing user {user.id}")

        # 2) credential — verified + active so login + admin status checks pass.
        cred = session.execute(
            select(AuthCredential).where(AuthCredential.user_id == user.id)
        ).scalar_one_or_none()
        if cred is None:
            session.add(
                AuthCredential(
                    id=uuid.uuid4(),
                    user_id=user.id,
                    password_hash=pwd_hash,
                    is_verified=True,
                )
            )
            print("  + created credential (verified)")
        else:
            cred.password_hash = pwd_hash
            cred.is_verified = True
            cred.failed_otp_attempts = 0
            cred.locked_until = None
            print("  ~ updated credential (password reset, verified, unlocked)")

        # 3) role — only SUPER_ADMIN needs a row; a plain Admin has no role (level => ADMIN).
        role_id: uuid.UUID | None = None
        if is_super:
            role = session.execute(
                select(AdminRole).where(AdminRole.name == SUPER_ADMIN_ROLE)
            ).scalar_one_or_none()
            if role is None:
                role = AdminRole(
                    id=uuid.uuid4(),
                    name=SUPER_ADMIN_ROLE,
                    description="Full platform administration (local QA seed).",
                    is_system_role=True,
                    is_active=True,
                )
                session.add(role)
                session.flush()
                print(f"  + created admin role {SUPER_ADMIN_ROLE}")
            role_id = role.id

        # 4) admin profile — must be ACTIVE and not soft-deleted to resolve a level.
        admin = session.execute(
            select(Admin).where(Admin.user_id == user.id, Admin.deleted_at.is_(None))
        ).scalar_one_or_none()
        if admin is None:
            session.add(
                Admin(
                    id=uuid.uuid4(),
                    user_id=user.id,
                    role_id=role_id,
                    profile_status=ProfileStatus.ACTIVE,
                )
            )
            print("  + created admin profile")
        else:
            admin.role_id = role_id
            admin.profile_status = ProfileStatus.ACTIVE
            print("  ~ updated admin profile (active)")

        session.commit()
    except Exception as exc:  # noqa: BLE001
        session.rollback()
        print(f"\nFAILED: {type(exc).__name__}: {exc}")
        return 1
    finally:
        session.close()

    level = "SUPER_ADMIN" if is_super else "ADMIN"
    otp = "111111" if settings.env == "local" else "(see OTP sender / debug log)"
    print("\nDONE - admin ready.")
    print(f"  email : {email}")
    print(f"  level : {level}")
    print("  login : http://localhost:3000/admin")
    print(f"  2FA   : enter OTP {otp}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
