---
name: to-tickets
description: Split a spec into small, ordered tickets that each deliver one observable behavior. Use after a spec is agreed, before implementation starts.
disable-model-invocation: true
---

# To tickets

Write `docs/tickets/<spec-name>.md` as a checklist, one line per ticket:

`- [ ] <behavior it delivers>. Acceptance test: \`<test name>\`.`

Rules:

- Build out design system first, then components, then features.
- One ticket is one behavior and one tdd loop. If its title needs "and", split it.
- Vertical slices: each ticket leaves the app working and visible, not a layer that only pays off at the end.
- Order by dependency. Write a dependency as `(after: <ticket title>)`.
- Tick the box in the file when the ticket is done. Progress lives in the file, not in chat.
