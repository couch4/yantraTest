---
name: to-spec
description: Turn an agreed understanding into a spec file under docs/specs/. Use after an interview, or when the user asks for a spec.
disable-model-invocation: true
---

# To spec

Write `docs/specs/<kebab-case-name>.md` with these sections:

- **Problem**: what is wrong or missing, in the user's words.
- **Behavior**: numbered, observable statements. Each must be testable, and each becomes at least one test.
- **Out of scope**: what this spec deliberately leaves alone.
- **Open questions**: anything unresolved. Empty means resolved.

Rules:

- Describe behavior, not internals. No file names or function names under Behavior.
- Use the terms in `docs/CONTEXT.md`. Add any new term there with a one-line definition.
- If a decision is hard to reverse, record it with the `write-adr` skill instead of burying it in the spec.
