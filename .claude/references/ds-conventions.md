# Design-system conventions (styled-components + tokens)

How migrated code is written in `frontend/`. The migrated trades list (`StatusFilter.tsx`, `TradesTable.tsx`, `ui/Badge.tsx`) shows the pattern, but it is under review: when it disagrees with `design/reference.html`, the reference wins.

## Sources of truth

- `design/reference.html`: how the system looks and behaves. Read it with `reference-map.md`.
- `frontend/src/lib/ds/tokens.css`: the token values. Generated and **read-only**. When a token looks wrong or is missing, use the nearest correct token or an exact literal with a `/* gap: … */` comment, and tell the user, so they can record it in `docs/DECISIONS.md` themselves.
- `frontend/src/lib/theme.ts`: legacy. Migrated code has no `({ theme }) =>` interpolations. When a file's last legacy read is gone, delete its theme import too.

## File structure

Each component lives in its own folder named after it, e.g. `ui/Badge/`:

```
Badge/
  index.tsx          # "use client"; the component, and its exports
  Badge.styles.ts    # every styled.<el> and css block, nothing else
  Badge.types.ts     # the props type, variant/tone unions, shared constants' types
  Badge.stories.tsx  # one story per variant and per state the reference shows
```

- `index.tsx` imports its styles file as a single namespace named after the component: `import * as Badge from "./Badge.styles"`. Styled exports use short role names (`export const Root = styled.span`, `Label`, `Meta`), and JSX reads `<Badge.Root><Badge.Label>…</Badge.Label></Badge.Root>`. Never named imports or aliases (`Root as BadgeRoot`), and never generic namespaces like `S` or `Styled`. Prefer descriptive roles; the namespace gives context, so short names are fine where the role is unambiguous (`Meta`, `Id`, `End`, `Chev`). If the namespace collides with the exported component function, declare the function as `function <Name>Component(...)` and re-export it at the end of the file (`export { <Name>Component as <Name> }`).
- `index.tsx` imports its types from `./Badge.types` and re-exports the public types (`export type { BadgeProps } from "./Badge.types"`). Consumers import from the folder (`ui/Badge`) or from `ui/index.ts`, never from the inner files.
- `<Name>.styles.ts` has no JSX and no React import. Transient-prop types for styled blocks come from `<Name>.types.ts`.
- `<Name>.types.ts` holds types only (plus `as const` value lists a type is derived from). No runtime logic.
- `<Name>.stories.tsx` uses Component Story Format (`export default { title: "ui/<Name>", component }`, one named export per story). Cover each variant and each state (hover/focus are shown via the interaction, disabled/loading/empty as their own stories).
- Tests stay in `frontend/src/test/<Name>.test.tsx`.
- When you touch a component still in the old single-file layout (`ui/<Name>.tsx`), move it into this structure as part of the change and update `ui/index.ts`. Check its imports still resolve (`grep -rn "ui/<Name>" frontend/src`).

## Styling

- Write styles as `styled.<el>` blocks in `<Name>.styles.ts`, with `"use client"` at the top of `index.tsx` like the existing files. Use no CSS files, no `className` utility strings, and no new styling or component libraries.
- Pass variant props as transient props (`$tone`, `$active`), so they never reach the DOM.
- Write a **variant** as a `css` block that sets local custom properties, and have the base rule read them. `ui/Badge` does this with `--badge-fill` and `--badge-ink`. Keep runtime interpolations out of hot paths: each distinct interpolation result generates a class, so table rows should get their state from an attribute (`[aria-selected]`, `[data-state]`) instead of a `${p => …}` per row.
- Make every value a `var(--token)`. Reach for the **semantic** tier first (`--fg-*`, `--bg-*`, `--border-*`, `--status-*`, `--text-<role>*`, `--space-*`, `--radius-control`/`-surface`/`-pill`, `--control-<size>-*`, `--row-*`, `--elevation-*`, `--duration-*`/`--easing-*`, `--layer-*`). Use primitives (`--grey-300`, `--font-size-13`) only where the reference itself does. Never use raw hex. Use a raw px value only where the reference has one; copy it exactly, never rounded to a nearby token.
- Set type as a full role, all four parts together: `font-size: var(--text-meta); line-height: var(--text-meta-line-height); font-weight: var(--text-meta-weight); letter-spacing: var(--text-meta-tracking);`.
- Use `font-variant-numeric: tabular-nums` for numbers that line up in columns or change in place (amounts, counts, times).

## States and behaviour

- Take each control's states from the reference: `:hover`, `:active`, `:focus-visible`, `:disabled`/`[aria-disabled]`, selected/pressed, loading and empty. Style state from ARIA or data attributes (`[aria-pressed="true"]`, `[aria-expanded]`), not from extra props.
- Focus works the way the reference does it: `box-shadow: var(--focus-ring)` (or `--focus-ring-inset` inside clipped containers), not an outline in a legacy colour.
- For motion, use `--duration-*` and `--easing-*`, and transition only `opacity`, `transform`, colours and shadows. The reference has a `prefers-reduced-motion` block; match it.
- Keep the behaviour the same. If the migration needs a behaviour change, make it and tell the user; for a bug you spot, report it to the user instead of fixing it.

## Done means

- `cd frontend && npm run typecheck && npm run test` passes.
- The component has been looked at in the running app (`npm run dev`, backend on :8000) beside its reference counterpart, in each state.
- Every value in the diff traces to a token or to a measured reference value.

## Candidate notes: hard rule

`docs/AUDIT.md`, `docs/DECISIONS.md` and `docs/AI_USAGE.md` are written by the candidate only (`AGENTS.md`). Never write them, and never draft prose meant for them. Report findings as raw facts (what, where, system value, build value, `path:line`) and let the candidate write the words.
