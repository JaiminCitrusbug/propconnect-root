#!/usr/bin/env bash
# Run the validation-gate checks for both repos and report a single pass/fail.
# Does NOT stop on first failure — it runs everything, then summarises, so one
# report shows every problem. Exit code is non-zero if any check failed.
#
# Adjust the commands below to match your repo's scripts if they differ.
set -uo pipefail

BE_DIR="${BE_DIR:-dental-scheduling-platform-BE}"
FE_DIR="${FE_DIR:-dental-scheduling-platform-FE}"

fail=0
run() {
  local label="$1"; shift
  echo ""
  echo "==> $label"
  if "$@"; then
    echo "    PASS: $label"
  else
    echo "    FAIL: $label"
    fail=1
  fi
}

# ---------- Backend ----------
if [ -d "$BE_DIR" ]; then
  pushd "$BE_DIR" >/dev/null
  # shellcheck disable=SC1091
  [ -f .venv/bin/activate ] && source .venv/bin/activate
  command -v ruff   >/dev/null 2>&1 && run "backend lint (ruff)"        ruff check .
  command -v mypy   >/dev/null 2>&1 && run "backend type-check (mypy)"  mypy .
  command -v pytest >/dev/null 2>&1 && run "backend tests (pytest+cov)" pytest --cov --cov-report=term-missing
  popd >/dev/null
else
  echo "Backend dir '$BE_DIR' not found; skipping backend checks."
fi

# ---------- Frontend ----------
if [ -d "$FE_DIR" ] && [ -f "$FE_DIR/package.json" ]; then
  pushd "$FE_DIR" >/dev/null
  run "frontend lint"        npm run --if-present lint
  run "frontend type-check"  npm run --if-present typecheck
  run "frontend tests"       npm run --if-present test
  run "frontend build"       npm run --if-present build
  popd >/dev/null
else
  echo "Frontend dir '$FE_DIR' not found; skipping frontend checks."
fi

echo ""
echo "=================================================="
if [ "$fail" -eq 0 ]; then
  echo " GATE: all checks passed."
else
  echo " GATE: one or more checks FAILED — task is BLOCKED, not done."
fi
echo "=================================================="
exit "$fail"
