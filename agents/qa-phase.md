# QA Phase

Tool-neutral standard. The system-level quality pass before release, driven by the Gherkin suite (Fix #7) and the coverage matrix (Fix #6).

Distinct from the per-task dev gates (#1/#2/#4): those check one ticket as it is built; QA checks the **whole product** before it ships, including how the parts interact and regress.

## Coverage areas (ADLC §16)

Functional · regression · UI · API · role/permission · security · data validation · edge cases · negative paths · browser compatibility · mobile responsiveness · accessibility · performance (where required).

## Automation vs human (do not blur this)

- **Automated:** run the Gherkin suite (#7) and its tag slices; draft test cases and the regression suite; refresh the coverage matrix (#6); compute coverage.
- **Human-owned — the AI must not sign these off:** exploratory testing, edge-case validation, UI/UX judgement, business-critical validation, and the **final QA approval / go-no-go**.

## The four artifacts (Claude drafts; humans own the decisions)

1. **QA execution checklist** — every coverage area: what was run, result, evidence.
2. **Defect log with classification** — severity × priority × type, each linked to US/FR/ticket/scenario.
3. **Regression impact analysis** — what changed, which areas/scenarios it touches, which regression scenarios to re-run.
4. **Release readiness report** — the go/no-go basket.

## Defect classification

- Severity: Blocker / Critical / Major / Minor / Trivial.
- Priority: P1 / P2 / P3 / P4.
- Type: functional / security / UI-UX / performance / data / regression / accessibility.
- Each defect links its US / FR / ticket / Gherkin scenario, and notes whether it **escaped the dev gates** — that count feeds the QA-defect-leakage metric (Fix #8).

## Release readiness — the go/no-go basket

- All `@critical` / business-critical scenarios pass.
- Zero open Blocker/Critical defects.
- Requirement coverage ≥ target; regression suite green.
- Security, accessibility, responsiveness, and performance checked where required.
- Per-task gates (#1/#2/#4) green for every shipped ticket.
- Known issues documented; client sign-off status recorded.
- (When available) SonarQube gate passed (#3).

**No-go** if any Blocker/Critical defect is open or any critical scenario fails. The report recommends; a human makes the call.

## Honesty rules

- Run the suite and record real results — never mark a coverage area passed without evidence (same rule as the validation gate).
- "Not run / not applicable" is recorded honestly, never as a silent pass.
- The AI prepares the basket and recommends; the final QA approval and go/no-go is a human decision.

## Portability

Single source of truth = this file. Adapters point here (Claude Code `AGENTS.md`; Cursor/Windsurf rules).
