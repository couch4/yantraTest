---
name: create-component
description: Build a new styled-components primitive or composed component on the design tokens, when the reference has a piece the blotter lacks (tabs, segmented control, drawer module, skeleton, textarea, avatar). Use when asked to create, add or compose a new component.
---

# Create component

Conventions: `.claude/references/ds-conventions.md`. Reading the reference: `.claude/references/reference-map.md`.

## 1. Compose or add?

Check whether existing parts already cover it: `frontend/src/components/ui/` (`Button`, `Badge`, `Card`, `Panel`, `EmptyState`, `Spinner`, `Dialog`) plus the reference's classes. Put the options to the user: **compose** (no new primitive; the styles stay local to the consumer) or **add** (a new `ui/<Name>/` folder, reusable), and recommend one. Recommend "add" only when a second consumer exists or the reference treats it as a named component. Wait for the answer: it is the candidate's decision to record.

## 2. API

Write the props type in `<Name>.types.ts` and a one-line usage before any styles. Keep native element props (`...rest` onto the root, `ComponentPropsWithoutRef<"button">`), express variants as transient `$props` with defaults, and give interactive parts their ARIA (role, `aria-pressed`/`-selected`/`-expanded`, an accessible name).

## 3. Build

- Folder: `frontend/src/components/ui/<Name>/` with `index.tsx` (`"use client"`, the component), `<Name>.styles.ts`, `<Name>.types.ts` and `<Name>.stories.tsx`, laid out as in the conventions' "File structure". Export it from `ui/index.ts`. Composed, page-specific parts stay with the consumer.
- Styles go in `<Name>.styles.ts` and come from a redline of the reference counterpart (`design-to-code` step 2), with every state the reference shows.
- Export styled components by short role name (`Root`, `Label`, `Chevron`) and import the styles file as a single namespace named after the component: `import * as Badge from "./Badge.styles"`. JSX reads `<Badge.Root><Badge.Label>…</Badge.Label></Badge.Root>`. Spell out role names, such as `Chevron` not `Chev`. When the namespace collides with the exported component function, declare it as `function <Name>Component(...)` and re-export at the end: `export { <Name>Component as <Name> }`.
- Keyboard: anything clickable is reachable by Tab and works with Enter/Space; roving focus or arrow keys only where the reference has them (tabs, segmented controls).

## 4. Verify

- One test in `frontend/src/test/<Name>.test.tsx` for its behaviour (ARIA state change, callback), using `src/test/helpers.tsx`. Test the behaviour, not the styles.
- `<Name>.stories.tsx` has a story for each variant and each state from the redline.
- `cd frontend && npm run typecheck && npm run test`, then the `design-review` skill on it.
