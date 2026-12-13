# Fidelity checklist

The details that make a migration look "almost right". Check each one against the redline.

## Type

- Each text element uses a full `--text-<role>` set (size, line-height, weight, tracking). A size without its line height changes the box height.
- `line-height: normal` in the reference is not `1.5`. Copy what the computed style says.
- Words that share a line share a baseline: mixed sizes need `align-items: baseline`, not `center`.
- Numbers in columns or that change in place use `tabular-nums`.
- `text-transform` and casing match the reference. Capitalising in CSS and capitalising in data look different on acronyms ("Usd").

## Boxes

- Copy padding per side; don't average it.
- Borders add to the size: a hairline border on a control changes its width.
- Controls use the `--control-<size>-height` / `-padding-x` the reference uses, not a hand-set height.
- A nested box takes its own radius (`--radius-small` inside `--radius-control`), not its parent's.
- Full-bleed dividers sit outside the parent's padding. Check the divider's x position and width.
- Table rows use `--row-*` heights, and their cell padding matches the reference's table rule.

## State and motion

- Hover, `:focus-visible` (`--focus-ring`), active and disabled all exist where the reference has them, and none moves the layout (no border or padding change on hover).
- Loading reserves the final size (skeleton or fixed-height spinner), so content arriving does not push its neighbours.
- Transitions use the `--duration-*`/`--easing-*` tokens on `opacity`/`transform`/colour only, and they respect `prefers-reduced-motion`.

## styled-components

- Variant props are transient (`$x`). A React warning about unknown DOM props means one leaked.
- Per-row or per-item interpolations multiply generated classes. Style per-item state through attributes.
- A `styled(Link)` or `styled(Component)` must forward `className`.
- No `theme.` read is left in a migrated file.
