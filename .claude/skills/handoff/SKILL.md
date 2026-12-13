---
name: handoff
description: Write a handoff file so the next session can resume without this chat's history. Use when stopping mid-task, at the end of a long session, or when the user asks for a handoff.
---

# Handoff

Write `.claude/handoffs/<yyyy-mm-dd>-<topic>.md`, under 60 lines. It sits outside `docs/`, so it is never mistaken for the candidate's notes.

- **State**: which brief part (1a, 1b, 2, 3) and which components are migrated, verified, or in progress.
- **Next**: the next concrete step, written as the first action to take.
- **Open redlines**: gaps, inferred states and decisions waiting for the user, as raw facts with `path:line`.
- **Resume**: `cd frontend && npm run typecheck && npm run test`.

Write facts and file references only: no summary prose about how the session went, since the candidate writes that themselves in `docs/AI_USAGE.md`.
