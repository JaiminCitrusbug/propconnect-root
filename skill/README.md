# The dev-kit Claude Code skill

`dev-kit/SKILL.md` is a Claude Code skill — the orchestrator that runs the whole development workflow and enforces the gates. With it installed, you (or a teammate) can type `/dev-kit` and Claude figures out the next step.

## Install

Copy the `dev-kit/` folder into your repo's skills directory:

```
<your repo>/.claude/skills/dev-kit/SKILL.md
```

(The leading `.claude/` folder couldn't be written from the authoring environment, so it ships here as `skill/dev-kit/` — just move it under `.claude/skills/` in your repo.)

## What it needs to work

The skill orchestrates the kit's files, so the repo must also have the kit deployed: `agents/`, `prompts/`, `docs/`, `features/`, `setup/`, `setup-prompts/`, and `RUNBOOK.md` (i.e. the rest of this `kit/` folder, copied into the repo root). The skill is the brain; those are the body.

## How to use

- Type `/dev-kit` and say what you want ("set up this project", "build the next task", "run the handoff", "do the release"). It detects where the project is and runs the right step.
- It will STOP at every human gate (G4 sign-off, per-task review/merge, release go/no-go) — by design.

## Relationship to the design-build skill

- **design-build** skill = produces the approved UI (React + Tailwind on a shared theme). Runs in the design repo, before development.
- **dev-kit** skill (this one) = builds the product from tickets + the approved design, through the gates.

They are separate skills for separate phases; the dev-kit consumes what design-build produces.

## Optional — per-phase skills

If you want finer control, you can split this into smaller skills (e.g. `/dk-setup`, `/dk-handoff`, `/dk-task`, `/dk-release`) by copying the matching section of `SKILL.md` into its own skill. The single `/dev-kit` skill is the simplest start.
