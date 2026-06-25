# _inject-ui-spec — Part C: componentize the approved screen (frontend)

Tool-neutral. Run at the start of a **frontend** task. Reuse the approved component — do not regenerate the look.

Read first:
- `agents/design-handoff.md` — the standard.
- `design/index/component-map.md` — which shared components this screen uses + the path to its approved component.
- the approved component (by path) — the source of truth for markup + classes.
- `docs/tickets/<ID>.md` — acceptance criteria + the user story.
- the API contract from the backend task (already field-reconciled in Part B).

Do:
1. Confirm the screen is approved and mapped (manifest). If not, STOP and flag.
2. **Reuse** the approved component: its markup, layout, and Tailwind classes (from the shared theme). Compose from the shared component library — no ad-hoc values, no re-derived styles.
3. Add only the **delta** the static design lacks — write it into the ticket as a short UI delta note (`docs/design/_UI_DELTA_NOTE_TEMPLATE.md`):
   - states: loading / empty / error / success,
   - API wiring (the reconciled contract),
   - interaction logic (sort, filter, submit, navigation).
4. Keep the approved screen as the fidelity reference for the visual check (Fix #11).
5. Flag any screen-vs-ticket/SRS discrepancy for human resolution — never silently reconcile.

Do NOT:
- Redesign the screen, change locked tokens, or invent screens/states the approved design doesn't cover.
- Re-describe the whole screen in prose — the approved component is the spec; you write only the delta.

Report back: component reused, delta added (states/API/interactions), and any discrepancy flagged.
