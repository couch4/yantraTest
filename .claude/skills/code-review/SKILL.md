---
name: code-review
description: Review a code change against the brief's constraints and the design-system conventions before it is called done. Use after a migration or fix, or when the user asks for a review.
---

# Code review

Runs in the main session. Conventions: `.claude/references/ds-conventions.md`.

1. Get the change: `git diff` against the baseline commit. If the repo has no git history, ask the user for the changed files.
2. Small change (about five files or fewer): review it yourself. Larger change: spawn `reviewer` subagents **in one message**, one focus each (A, B, C below), giving each the changed file list and the diff. Merge the results, drop duplicates and rank them.

Checks, each applied to every changed file:

- **A. System fidelity.** Only tokens, the right tier, no `theme.` left in migrated files, every state the reference has, `--focus-ring`, motion tokens and reduced motion. Values match the reference (spot-check against `design/reference.html`).
- **B. Behaviour and a11y.** Behaviour is unchanged unless the change says why. Semantic elements, keyboard access, ARIA state, no layout shift on hover or load, and no per-row interpolation churn. Existing tests were not edited to pass.
- **Naming.** Styled components are imported as a single namespace named after the component (`import * as Badge from "./Badge.styles"`) and used as `<Badge.Root>`, `<Badge.Label>`. Styled exports use short role names (`Root`, `Label`); the namespace gives context, so concise names are fine where the role is unambiguous — never named imports, aliases, or `S.*`/`Styled.*`.
- **C. Constraints.** Light theme only. No new component or CSS library. `tokens.css` and the API (`src/`, Python) untouched. `docs/AUDIT.md`, `docs/DECISIONS.md` and `docs/AI_USAGE.md` untouched. `npm run typecheck && npm run test` pass.

Report findings ranked by severity, each with `path:line` and a one-line reason. List them before you fix anything, then fix only the clearly in-scope ones, or hand them to `code-fix`.
