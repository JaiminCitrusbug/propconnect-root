<!-- Append this section to docs/gates/<TASK_ID>.md after the validation gate is GREEN. -->

## 5. Human Gate (G4) — review before merge

- Reviewer: <name>
- Role: <peer | Tech Lead | QA Lead>
- Date: <YYYY-MM-DD>
- Precondition — validation gate GREEN? <yes / no>   <!-- must be "yes" before reviewing -->

Reviewer checklist:

- [ ] Satisfies the ticket's acceptance criteria & Gherkin (the tests test the right thing)
- [ ] No scope added beyond the approved ticket
- [ ] Follows agent standards (layering / atomic / API / DB rules)
- [ ] Security items honoured (authorization, input validation, no secrets, no PII in logs, upload safety)
- [ ] Traceability intact: US → FR → ticket → test; every scenario maps to a passing test
- [ ] Tests honest (no skip / xfail / weakened / commented; coverage not lowered)
- [ ] Gate report complete with real evidence, no open blockers

State (pick exactly one): **Approved** / **Conditional** / **Rejected** / **Pending**

- If Conditional — required edits before merge:
  - <edit 1>
- If Rejected — reasons (returns to BUILD):
  - <reason 1>
- Notes:
  - <...>

> The AI never sets this state. Only a human sets Approved / Conditional / Rejected. No merge on Pending.
