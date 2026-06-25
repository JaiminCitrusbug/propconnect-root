# STATE.md (template)

Copy to the workspace root as `STATE.md`. **This is one current snapshot — overwrite it, never append.** Do not leave stale or contradictory lines from a previous session. Source of truth for task content is `docs/tickets/`; ordering is `EXECUTION_ORDER.md`; dependency map is `WORK_GRAPH.md`. This file tracks only progress and gate state.

- **Current phase:** <Setup | Handoff | Build | Release>
- **G4 sign-off:** <Pending | Approved | Conditional> — `docs/gates/G4_SIGNOFF.md` (build must not start until Approved)
- **Current task:** <TASK_ID or none>
- **Next task:** <TASK_ID>
- **Completed (merged + gated):** <list> (<n> / <total>)
- **Blocked:** <list or none>
- **Last updated:** <date> — <one-line note>

## Gate state (in-progress / blocked tasks only)

### <TASK_ID> — <title>  (branch: `feat/<TASK_ID>-<slug>`)
- **Reconcile:** <done → path | n/a>
- **Backend:** <DONE & committed <sha> | in progress | n/a>
- **Frontend:** <DONE & committed <sha> | in progress | n/a>
- **Validation gate (#1):** <DONE — green → docs/gates/<ID>.md (real numbers) | BLOCKED — reason>
- **Fresh-eyes review (#2):** <DONE → docs/reviews/<ID>.md (severity) | pending>
- **Visual check (#11):** <pass | diff to fix | pending>
- **CI (#3):** <green on PR #<n> | not run>
- **Human gate (G4/#4):** <Approved by <non-author> | PENDING — never self-approve>
- **Coverage matrix + audit log:** <updated | pending>
- **Remaining:** <what's left>

> Keep this list to in-progress and blocked tasks only. When a task is fully merged and gated, drop its detail block and bump the "Completed" count above. One snapshot, always current.
