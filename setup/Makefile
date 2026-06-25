# Validation Gate — one-command setup & verify (tool-neutral)
# Run by a human or CI, not by the constrained coding agent.
# Works the same whether code is written by Claude Code, Cursor, or Windsurf.
#
# Override repo folder names if yours differ:
#   make setup BE_DIR=backend FE_DIR=frontend

BE_DIR ?= dental-scheduling-platform-BE
FE_DIR ?= dental-scheduling-platform-FE

.PHONY: setup verify gate help

help:
	@echo "make setup   - install backend + frontend dependencies (step zero)"
	@echo "make verify  - run lint, type-check, tests, build, coverage for both repos"
	@echo "make gate    - run verify, then remind you to fill docs/gates/<ID>.md"

setup:
	@BE_DIR="$(BE_DIR)" FE_DIR="$(FE_DIR)" bash scripts/setup.sh

verify:
	@BE_DIR="$(BE_DIR)" FE_DIR="$(FE_DIR)" bash scripts/verify.sh

gate: verify
	@echo ""
	@echo "Checks finished. Now record the real output in docs/gates/<TASK_ID>.md"
	@echo "(template: docs/gates/_GATE_REPORT_TEMPLATE.md). A tick is not evidence."
