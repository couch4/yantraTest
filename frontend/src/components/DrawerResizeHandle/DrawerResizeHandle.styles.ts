import styled from "styled-components";

/*
 * .dwgrab (reference.html:3338-3348): an 8px strip straddling the drawer's
 * leading edge, above the drawer layer. It follows the edge as the grid column
 * animates; closed, it parks off the edge and hides (.grid.nodw .dwgrab, 3343).
 */
export const Root = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  right: calc(var(--dw) - var(--space-4));
  z-index: calc(var(--layer-drawer) + 1);
  width: var(--space-8);
  padding: 0;
  border: 0;
  background: none;
  cursor: col-resize;
  touch-action: none;
  transition:
    right var(--duration-slow) var(--easing-standard),
    visibility var(--duration-slow);

  [data-drawer="closed"] > & {
    right: calc(-1 * var(--space-4));
    visibility: hidden;
  }

  /* body.resizing .dwgrab (1457): no transition while the width is being set. */
  [data-resizing] > & {
    transition: none;
  }

  /* .dwgrab::after (3344-3347): a 2px brand line, shown after a short delay on hover. */
  &::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc((var(--space-8) - var(--space-2)) / 2);
    width: var(--space-2);
    background: var(--brand-fill);
    opacity: 0;
    transition: opacity var(--duration-quick) var(--easing-standard) var(--duration-moderate);
  }

  /* 3347 */
  &:hover::after,
  &[data-dragging]::after,
  &:focus-visible::after {
    opacity: 1;
  }

  /* .dwgrab.floor (3348): the line turns amber at the minimum or maximum. */
  &[data-limit]::after {
    background: var(--status-warning-fill);
  }
`;
