---
name: implement-task
description: Implement the next open ticket from docs/tickets/, test first, then review it and tick it off. Use when the user asks to build the next ticket or to work through a spec.
disable-model-invocation: true
---

# Implement task

1. Open the spec and its tickets file. Pick the first unchecked ticket whose dependencies are checked.
2. For a broad question about existing code, use the `researcher` subagent and work from its summary.
3. Use the `tdd` skill for each behavior in the ticket. For a large change, give the code to the `implementer` subagent.
   When a behavior adds or changes a component, build it with the `create-component` skill, not by hand, and follow its tier, `data` and `slotProps` rules.
4. Run `bun run check` and fix failures. Never disable a check to get past it.
5. Use the `code-review` skill on the change. Fix what it finds, or record why you did not.
6. Tick the ticket. Commit only if the user asked for commits.
7. If blocked, write the blocker under the ticket's checkbox and stop. Do not guess your way through.
