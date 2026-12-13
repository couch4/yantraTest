---
name: code-fix
description: Work through the findings of a code review that was just carried out, either all at once or one at a time with the user. Use after a code review, or when the user asks to fix the review findings.
---

# Code fix

Runs in the main session, not a fork: the subagent cannot ask questions, and the findings are in this conversation. The `implementer` subagent makes each fix. You keep the list and talk to the user.

## 1. Collect

- Take the findings from the latest `code-review` result in this conversation, in order (most severe first). If the arguments name a file or spec, use that too.
- No review in the conversation: say so, offer to run `code-review`, stop. Never invent findings.
- Show a numbered list: `path:line`, one-line reason. Drop nothing. "Could not verify" items are not findings; mention them, do not fix them.

## 2. Ask the mode

AskUserQuestion: **Fix all** (no stops) or **Step through** (stop after each finding).

## 3. Fix one finding

Spawn `implementer` with:

- the finding verbatim,
- the files it may touch (if a fix needs anything else, it stops and reports why),
- the rule that existing tests are never edited or weakened,
- an instruction to run `cd frontend && npm run typecheck && npm run test` and report briefly: what changed, which files, check result.

Run findings sequentially, never in parallel (fixes may share files). On a blocker, or a typecheck/test failure the fix did not cause, mark the finding **blocked** with the reason and move on (or tell the user when stepping through). No retry loops.

## 4. Fix all

Run step 3 for every finding, then summarise: fixed, blocked, skipped, each with number and one line, ending with the last typecheck and test result.

## 5. Step through

Before the first fix, present finding 1: `path:line`, why it matters, planned change. After each fix, report **Fixed** (change, files, check result) and **Next** (same detail), then ask: **Address next step** or **Skip next step**. Skip marks it skipped and presents the one after. After the last finding, give the step 4 summary.

## Rules

- Never commit; leave changes in the working tree.
- Fix only what the review listed. If you disagree with a finding, say so and let the user skip it.
- State lives in the conversation. For a long run, offer `handoff` instead of a status file.
- Never write `docs/AUDIT.md`, `docs/DECISIONS.md` or `docs/AI_USAGE.md` (see `AGENTS.md`). When a finding is "record this", tell the user what to record and leave the writing to them.
