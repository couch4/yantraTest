---
name: design-review
description: Compare a built component or screen with its design/reference.html counterpart and report every discrepancy as measured values: tokens, type, spacing, states, keyboard, motion, loading and performance. Use to audit the migrated trades list, or before calling a migration done.
argument-hint: "[component or route]"
---

# Design review

Read-only. Conventions: `.claude/references/ds-conventions.md`. Reading the reference: `.claude/references/reference-map.md`.

The output is a **findings table** of raw facts for the candidate. Never write `docs/AUDIT.md` or prose for it (see the notes rule).

## Checks

Run every check on every part in scope. The review is done when each part has a verdict for each check: a finding, "matches", or "reference silent".

1. **Tokens.** Every value is a token from the right tier: no hex, no legacy `theme.`, and no px where a token exists. A primitive used where a semantic token fits counts as a finding.
2. **Static match.** Type role (size, line height, weight, tracking, casing), colour, spacing per side, radius, border, control height and row height, compared against the reference rules and computed values.
3. **States.** Hover, active, focus-visible (does it use `--focus-ring`?), disabled, selected/pressed, empty, error and loading. Check for any state that shifts the layout.
4. **Keyboard and a11y.** The tab order reaches everything interactive; the element types are right (a clickable `div` is a finding); there are accessible names and ARIA state, and contrast is checked against the actual token pair.
5. **Motion.** Durations and easings are tokens, only cheap properties are animated, and `prefers-reduced-motion` is honoured. Compare with the reference's motion for the same interaction.
6. **Loading and performance.** Layout shift on data arrival, and spinner versus skeleton against the reference. Run the `ui-perf` skill when anything looks janky or a list renders many rows.
7. **System problems.** Places where the reference contradicts itself, a token looks wrong, or the system has nothing for something the product needs. Report these separately; they aren't build bugs.

Treat the app header and the overall page layout as out of scope for component-level findings on the trades list; list them under "page-level" instead.

## Report

| # | part | check | reference (value + token) | build (value) | `path:line` | severity (block / fix / note) |
|---|---|---|---|---|---|---|

Order by severity. Then list "could not verify" items with what would verify them (for example, a browser tool or a DevTools reading from the user).
