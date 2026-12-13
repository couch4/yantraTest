import styled, { keyframes } from "styled-components";
import { ScrollArea } from "../ui/ScrollArea";

/*
 * .grid (reference.html:1432-1442): the work area is a grid whose last column is
 * the drawer. Opening the drawer animates that column from 0 to --dw, so the list
 * gives up the width the drawer takes, and the drawer (fixed width, clipped by the
 * grid) is revealed as the column grows. --dw is set inline from the drawer's
 * width (DrawerResizeHandle); the handle writes it directly while dragging.
 */
export const Grid = styled.div`
  /* Fallback before the inline width lands: DW_REST, the width the reference opens the drawer at. */
  --dw: 450px;
  --dwcol: 0px;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--dwcol);
  flex: 1 1 auto;
  min-height: 0;
  overflow: clip;
  transition: grid-template-columns var(--duration-slow) var(--easing-standard);

  &[data-drawer="open"] {
    --dwcol: var(--dw);
  }

  /* body.resizing (reference.html:1457-1459): the column tracks the pointer with no lag. */
  &[data-resizing] {
    transition: none;
    cursor: col-resize;
    user-select: none;
  }
`;

/*
 * .brkscroll: the one scroll container; sticky bands, headers and pinned
 * columns stick to it. It scrolls both axes, so the ScrollArea draws the custom
 * scrollbar on both. The reference hides the vertical bar (width:0) because
 * .center scrolls vertically there; here the rows scroll vertically in this
 * element, so it keeps ScrollArea's 10px on both axes.
 */
export const Scroll = styled(ScrollArea)`
  flex: 1 1 auto;
  overscroll-behavior: none;
  padding: 0;
  scroll-padding-top: var(--row-md);
`;

/* #center[data-surface="trades"] (reference.html:1486-1493) */
export const Center = styled.section`
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--bg-default);

  /*
   * Everything but the scroller keeps its height (filter chips, status band,
   * and the bulk bar docked below the scroller). Only the scroller flexes, so
   * a bulk bar shrinks the rows' viewport instead of pushing it off screen.
   */
  > :not(${Scroll}) {
    flex: 0 0 auto;
  }
`;

/* .drawer (reference.html:1673-1677) */
export const Drawer = styled.aside`
  display: flex;
  flex-direction: column;
  justify-self: start;
  width: var(--dw);
  min-height: 0;
  overflow: hidden;
  background: var(--bg-default);
`;

/* busypulse (reference.html:2466-2467). 1200ms is the reference's raw value. */
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

/* Inferred loading state: reserves the group band and row heights. */
export const Skeleton = styled.div`
  padding: var(--space-24) var(--space-12) 0;

  > span {
    display: block;
    height: var(--row-lg);
    border-bottom: var(--border-width-hairline) solid var(--border-divider);
    background: linear-gradient(var(--bg-tint), var(--bg-tint)) no-repeat left center / 100%
      var(--control-xs-height);
    animation: ${pulse} 1200ms var(--easing-standard) infinite;
  }

  > span:first-child {
    height: var(--row-md);
    background-size: 120px var(--control-xs-height);
  }

  @media (prefers-reduced-motion: reduce) {
    > span {
      animation: none;
    }
  }
`;

/* Announced to screen readers only: the selection status. */
export const Live = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;
