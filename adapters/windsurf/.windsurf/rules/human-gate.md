---
trigger: always_on
---

# Human Gate (G4 — always on)

Follow `agents/human-gate.md` for every task — it is the single source of truth; this rule only enforces it.

No task merges without a human's **Approved** (or **Conditional** after the listed edits are made). The AI may never self-approve. After the validation gate is GREEN, prepare the review pack (`prompts/_human-gate.md`), append the Human Gate section to `docs/gates/<TASK_ID>.md`, and set the task PENDING-REVIEW. Never request review on red or blocked work. Human review overrides AI output, always.
