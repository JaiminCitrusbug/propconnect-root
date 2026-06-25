#!/usr/bin/env python
"""Seed an active SELLER KYC template for local QA (PropConnect).

The seller KYC form (roadmap step A5) only renders when there is an *active* KYC template for the
seller's region. This seeds one for the already-seeded country (prefers Nigeria / code 'NG', else the
first country) as a **country-level** template (covers every state in that country), with two
required document fields whose weights sum to 100.

It reuses the application's own service + models, so the template is byte-for-byte what the API would
create. Re-running it replaces the active SELLER template for that region (idempotent).

Run with the project venv (from anywhere):

    propconnect-be/env/Scripts/python.exe propconnect-be/scripts/create_kyc_template.py
"""
from __future__ import annotations

import os
import sys

BE_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BE_ROOT)
sys.path.insert(0, BE_ROOT)

from sqlalchemy import select  # noqa: E402

from src.application.kyc.template_service import KycTemplateService  # noqa: E402
from src.domain.kyc_template import FieldType, TemplateField, TemplateRole  # noqa: E402
from src.infrastructure.db import SessionLocal  # noqa: E402
from src.infrastructure.models.admin import Country  # noqa: E402
from src.infrastructure.models.auth import User  # noqa: E402
from src.infrastructure.repositories.kyc_template import SqlKycTemplateRepository  # noqa: E402

# Two required document fields, weights summing to 100 (activation requires sum == 100 + a mandatory).
FIELDS = (
    TemplateField(
        key="national_id", label="National ID", type=FieldType.DOCUMENT_UPLOAD,
        required=True, weight=60,
    ),
    TemplateField(
        key="proof_of_address", label="Proof of Address", type=FieldType.DOCUMENT_UPLOAD,
        required=True, weight=40,
    ),
)


def main() -> int:
    session = SessionLocal()
    try:
        country = session.execute(
            select(Country).where(Country.code == "NG", Country.deleted_at.is_(None))
        ).scalar_one_or_none()
        if country is None:
            country = session.execute(
                select(Country).where(Country.deleted_at.is_(None)).limit(1)
            ).scalar_one_or_none()
        if country is None:
            print("ERROR: no country found. Seed admin.countries first (see roadmap step 2).")
            return 1

        created_by = session.execute(select(User.id).limit(1)).scalar_one_or_none()
        if created_by is None:
            print("ERROR: no users exist to attribute the template to. Register a user first.")
            return 1

        # Read ORM attributes into plain values before the session closes (avoids detached access).
        country_name, country_code = country.name, country.code

        service = KycTemplateService(repo=SqlKycTemplateRepository(session))
        template = service.create_template(
            role=TemplateRole.SELLER,
            country_id=country.id,
            state_id=None,  # country-level → every state in the country becomes selectable
            fields=FIELDS,
            grace_period_days=30,
            created_by=created_by,
            activate=True,
        )
        template_id = template.id
    except Exception as exc:  # noqa: BLE001
        session.rollback()
        print(f"FAILED: {type(exc).__name__}: {exc}")
        return 1
    finally:
        session.close()

    print("DONE - active SELLER KYC template created.")
    print(f"  template_id : {template_id}")
    print(f"  region      : {country_name} ({country_code}) - country-level (all states)")
    print(f"  fields      : {', '.join(f.label for f in FIELDS)}")
    print("  next        : sellers can now run KYC (roadmap A5).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
