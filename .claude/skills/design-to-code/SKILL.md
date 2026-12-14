---
name: design-to-code
description: Migrate a legacy components or screens onto the design system, matched to it's counterpart in design/reference.html. Use when asked to migrate, restyle or "bring onto the system" a component, panel, page or ui/ primitive.
argument-hint: "[component or route]"
---

# Design to code

Migrate one component at a time from `theme.ts` onto the tokens, so that it matches its reference counterpart **measured, not eyeballed**. Conventions: `.claude/references/ds-conventions.md`. Reading the reference: `.claude/references/reference-map.md`. Read both first.

## 1. Scope

- Name the file(s) and the reference counterpart from the map. List the `ui/` primitives the component uses. Migrate a primitive before its consumers, and check its other consumers (`grep -rn "<Name" frontend/src`) so they don't regress.
- List every legacy read: `grep -n 'theme\.' <file>`. The step is done when that list is empty.
- Ask the user whether to include Storybook stories for this component (yes / no). Record the answer and apply it in step 3. Don't assume either way, even if a stories file already exists.

## 2. Redline

For each visible part, extract the reference values (static rules first, then the rendered page for boxes and winning rules) into the redline table from `reference-map.md`. Cover every state the reference shows: hover, focus, pressed/selected, disabled, loading and empty. Mark a value **inferred** where the reference is silent, and **gap** where it has a value but no token. The step is done when every part has a row for each property it sets.

Where the blotter needs something the reference doesn't have, propose a choice to the user (compose from existing pieces, or add a new piece) with one line of reasoning each. Then wait. The decision belongs to the candidate.

## 3. Build

- If the component is still a single file, split it into the folder layout from the conventions' "File structure" (`index.tsx`, `<Name>.styles.ts`, `<Name>.types.ts`, plus `<Name>.stories.tsx` only if the user said yes to stories) and update `ui/index.ts` and any direct imports.
- Rewrite the styled blocks in `<Name>.styles.ts` from the redline, one part at a time. If the user said yes to stories, add a story per variant and state to `<Name>.stories.tsx`; if no, skip stories entirely (leave any existing stories file as it is). Keep the markup and the behaviour unless the reference needs a different element (a `<button>` for a clickable thing, a `<table>` for tabular data); tell the user about any such change.
- Import the styles file as a single namespace named after the component (`import * as TopBar from "./TopBar.styles"`) and use parts as `<TopBar.Root>`, `<TopBar.BrandLink>`. Styled exports use short role names spelled out rather than abbreviated — never named imports, aliases, or `S.*`/`Styled.*`.
- Run every item in `references/fidelity.md` against the diff.

## 4. Verify

- `cd frontend && npm run typecheck && npm run test`. Existing tests encode behaviour: when one fails, fix the code, not the test, unless the user agrees that the behaviour change is intended.
- Look at it in the running app beside the reference, state by state, using a browser tool if one is connected. Otherwise list exactly what the user should check, and in which state.
- Report: the remaining **gaps** (value plus nearest token), **inferred** states, behaviour changes, and any bugs you saw but did not fix. Report raw facts only (see the notes rule in the conventions).
