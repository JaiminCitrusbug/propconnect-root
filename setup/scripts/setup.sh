#!/usr/bin/env bash
# Step zero: install dependencies so the validation gate can actually run.
# Idempotent and safe to re-run. Run from the workspace root.
set -euo pipefail

BE_DIR="${BE_DIR:-dental-scheduling-platform-BE}"
FE_DIR="${FE_DIR:-dental-scheduling-platform-FE}"

echo "=================================================="
echo " Validation Gate setup"
echo " backend:  $BE_DIR"
echo " frontend: $FE_DIR"
echo "=================================================="

# ---------- Backend (Python) ----------
if [ -d "$BE_DIR" ]; then
  echo ""
  echo "==> Backend dependencies ($BE_DIR)"
  (
    cd "$BE_DIR"
    python3 -m venv .venv
    # shellcheck disable=SC1091
    source .venv/bin/activate
    python -m pip install --upgrade pip >/dev/null
    if command -v poetry >/dev/null 2>&1 && { [ -f poetry.lock ] || [ -f pyproject.toml ]; }; then
      echo "    using poetry"
      poetry install
    elif [ -f requirements.txt ]; then
      echo "    using requirements.txt"
      pip install -r requirements.txt
    elif [ -f pyproject.toml ]; then
      echo "    using pyproject.toml (editable)"
      pip install -e .
    else
      echo "    no backend dependency file found; skipping"
    fi
  )
else
  echo "==> Backend dir '$BE_DIR' not found; skipping."
fi

# ---------- Frontend (Node) ----------
if [ -d "$FE_DIR" ]; then
  echo ""
  echo "==> Frontend dependencies ($FE_DIR)"
  (
    cd "$FE_DIR"
    if [ -f package-lock.json ]; then
      echo "    using npm ci (package-lock.json)"
      npm ci
    elif [ -f package.json ]; then
      echo "    using npm install (no lockfile — commit one for reproducibility)"
      npm install
    else
      echo "    no package.json found; skipping"
    fi
  )
else
  echo "==> Frontend dir '$FE_DIR' not found; skipping."
fi

echo ""
echo "=================================================="
echo " Setup complete. Dependencies are ready."
echo " Next: 'make verify' to run the gate checks."
echo "=================================================="
