# Generator 2 — CSV → Prompts

Run this SECOND (after tickets, before bootstrapping). Paste it to your AI tool in the workspace root.

---

Generate short execution prompt files from the Jira CSV.

This is a CSV-to-prompt-wrapper conversion task only. Do not implement code. Do not inspect source files. Do not read agent files. Do not create ticket files. Do not update STATE.md, Graphify, or any workflow file. Only read `raw_csv/` and generate/update `prompts/`.

Input rule:
- Find the Jira CSV in `raw_csv/`. One → use it. Several → newest, and report. None → stop and report.

Output rule:
- Create `prompts/` if missing. Generate one `.md` prompt file for every Jira **Task** row. Filename = the task reference ID (matches the ticket filename). No `_BE`/`_FE` files. Do not put the full Jira description in the prompt. Do not delete unrelated prompts.

Prompt files stay short — the full detail lives in `docs/tickets/<ID>.md`. Use this exact format:

```
# <Task Reference ID> - <Task Summary>

Before implementing, read:
- agents/tech-stack.md
- agents/backend.md
- agents/frontend.md
- agents/delivery.md
- agents/universal.md
- agents/validation-gate.md
- agents/human-gate.md
- agents/traceability.md
- agents/design-handoff.md
- docs/tickets/<Task Reference ID>.md

You are implementing the combined feature task "<Task Summary>" for story <Story Reference ID> "<Story Summary>".

Use docs/tickets/<Task Reference ID>.md as the full source of truth for epic context, story behaviour, acceptance criteria, Gherkin, task/backend/frontend requirements, validations, affected areas, dependencies, and delivery expectations.

Do not read the raw CSV during implementation. Work on this one combined task only.
Backend first: run prompts/_reconcile-fields.md before building the API. Then implement the backend, then the frontend (componentize the approved screen via prompts/_inject-ui-spec.md). Do not invent UI.
Before marking done: run prompts/_validate.md (gate green with evidence) and the fresh-eyes review. Open a PR (CI must pass) and get a human gate approval before merge.
```

Prompt content rules:
- Keep prompts short. Do not copy full Epic/Story/Task descriptions. Do not add Graphify/STATE/branch rules. The prompt points to the ticket as the source of truth.

Reference ID rule:
- Prefer the `Reference:` value; else derive a stable ID. Filenames must match the ticket file path in `docs/tickets/`.

Also create/update `prompts/README.md` with: source CSV used, total task prompts generated, naming convention, note that prompts are combined BE+FE wrappers and full detail lives in `docs/tickets/`, and any skipped/malformed rows.

When finished, report: CSV used, number of prompt files generated, files created under `prompts/`, skipped rows, malformed rows.
