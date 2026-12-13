import styled from "styled-components";
import Link from "next/link";

/* The grid's root: owns the arrow-key handling for row links. */
export const Root = styled.div``;

/* .collapsible-trigger inside the band: the whole band label toggles its rows. */
export const Toggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  min-width: 0;
  height: var(--row-md);
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;

  &:focus-visible {
    box-shadow: var(--focus-ring);
    border-radius: var(--radius-small);
  }
`;

/* .table-sort: a column header button. */
export const SortButton = styled.button`
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-align: inherit;
  cursor: pointer;

  &:hover {
    color: var(--fg-default);
  }
  &:focus-visible {
    box-shadow: var(--focus-ring);
    border-radius: var(--radius-small);
  }
`;

/* .group-block (reference.html:2021) */
export const Group = styled.section`
  display: block;
  min-width: min-content;
`;

/*
 * .group-band (reference.html:2023-2036) holding an inert
 * .collapsible-trigger (height --row-md). Sticks with its top padding scrolled away.
 */
export const Band = styled.div`
  position: sticky;
  top: calc(-1 * var(--space-24));
  z-index: calc(var(--layer-sticky) + 1);
  display: flex;
  align-items: center;
  gap: var(--space-8);
  padding: var(--space-24) var(--space-12) 0;
  background: var(--bg-default);
`;

export const BandInner = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-8);
  flex: 1 1 auto;
  min-width: 0;
  height: var(--row-md);
`;

/*
 * .glabel.group-band-label: caption role, but the reference sets weight regular.
 * Sticky at the scrollport's left edge (inset by the band's padding) so the
 * label stays put on horizontal scroll; the band spans the group, so there is
 * always travel left inside it.
 */
export const Label = styled.h2`
  position: sticky;
  left: var(--space-12);
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  min-width: 0;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-secondary);
  font-size: var(--text-caption);
  line-height: var(--text-caption-line-height);
  letter-spacing: var(--text-caption-tracking);
  text-transform: var(--text-caption-transform);
  font-weight: var(--weight-regular);
`;

/* .navlead (reference.html:1461) */
export const Lead = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: var(--icon-size-16);
`;

/* .dot[data-color] (reference.html:1464-1471): neutral unless the status needs attention. */
export const Dot = styled.span`
  display: inline-block;
  flex: 0 0 auto;
  /* gap: no --dot-md token; reference --dot-md is var(--space-6) */
  width: var(--space-6);
  height: var(--space-6);
  border-radius: 50%;
  background: var(--fg-tertiary);

  &[data-color="warning"] {
    background: var(--status-warning-border);
  }
  &[data-color="danger"] {
    background: var(--status-danger-fill);
  }
`;

/* .gcount (reference.html:1180). Sticky at the scrollport's right edge, like the label. */
export const Count = styled.span`
  position: sticky;
  right: var(--space-12);
  flex: 0 0 auto;
  margin-left: auto;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
`;

/*
 * .table[data-kind="list"][data-head-tone="quiet"][data-clickable]
 * (reference.html:1693-1792). Fixed layout with one colgroup so columns line
 * up across groups.
 */
export const Table = styled.table`
  /* The select column's width; the Trade ID column pins at this offset. */
  --table-select-w: 40px;
  width: 100%;
  min-width: 1080px; /* gap: reference --listmin, no token; below it the list scrolls sideways */
  table-layout: fixed;
  border-collapse: collapse;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);

  /* Inferred: the reference sizes columns to content; fixed shares keep groups aligned. */
  > colgroup > col[data-col="select"] { width: var(--table-select-w); }
  > colgroup > col[data-col="id"] { width: 13%; }
  > colgroup > col[data-col="counterparty"] { width: 19%; }
  > colgroup > col[data-col="status"] { width: 11%; }
  > colgroup > col[data-col="notional"] { width: 13%; }
  > colgroup > col[data-col="product"] { width: 15%; }
  > colgroup > col[data-col="date"] { width: 11%; }
  > colgroup > col[data-col="comment"] { width: 18%; }
  /* Sized to the md icon button plus the pinned cell's space-12 padding each side. */
  > colgroup > col[data-col="action"] {
    width: calc(var(--control-md-height) + 2 * var(--space-12));
  }

  > thead > tr > th[data-kind="select"],
  > tbody > tr > td[data-kind="select"] {
    padding-right: 0;
  }

  > thead > tr > th,
  > tbody > tr > td {
    padding: var(--space-4) var(--space-8);
    border-bottom: var(--border-width-hairline) solid var(--border-divider);
    vertical-align: middle;
    text-align: left;
  }

  > thead > tr > th:first-child,
  > tbody > tr > td:first-child {
    padding-left: var(--space-12);
  }

  > tbody > tr:last-child > td {
    border-bottom: 0;
  }

  > thead > tr > th {
    position: sticky;
    top: var(--row-md);
    z-index: calc(var(--layer-sticky) + 1);
    height: var(--row-md);
    /* data-head-tone="quiet": tables under a group band (reference.html:1748, QUIET_UNDER) */
    background: var(--bg-default);
    color: var(--fg-tertiary);
    font-weight: var(--text-meta-weight);
    white-space: nowrap;
  }

  > tbody > tr > td {
    --row-layer: transparent;
    height: var(--row-lg);
    background: linear-gradient(var(--row-layer), var(--row-layer)) var(--bg-default);
    color: var(--fg-default);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background-color var(--duration-quick) var(--easing-standard);
  }

  /*
   * Pinned leading columns: .table-cell[data-pinned] (reference.html:1785-1788),
   * mirrored to the left edge. Body cells take the sticky layer; header cells sit
   * above them and above the sticky header row. The last pinned column draws the
   * divider on its trailing edge, so scrolled cells read as passing under it.
   */
  > thead > tr > [data-pinned],
  > tbody > tr > [data-pinned] {
    position: sticky;
    z-index: var(--layer-sticky);
  }
  > thead > tr > [data-pinned] {
    z-index: calc(var(--layer-sticky) + 2);
  }
  > thead > tr > [data-pinned="select"],
  > tbody > tr > [data-pinned="select"] {
    left: 0;
  }
  > thead > tr > [data-pinned="id"],
  > tbody > tr > [data-pinned="id"] {
    left: var(--table-select-w);
  }
  /* The divider shows only once the scroller is past 0 (data-xscrolled-start). */
  [data-xscrolled-start] & > thead > tr > [data-pinned="id"],
  [data-xscrolled-start] & > tbody > tr > [data-pinned="id"] {
    box-shadow: inset calc(-1 * var(--border-width-hairline)) 0 0 var(--border-divider);
  }

  /* Pinned trailing action column (reference.html:1785-1788). */
  > thead > tr > [data-pinned="end"],
  > tbody > tr > [data-pinned="end"] {
    right: 0;
    /* Edge cells open tooltips against their right edge, else the hidden bubble widens the scroll area. */
    & [role="tooltip"] {
      left: auto;
      right: 0;
      transform: none;
    }
    padding-left: var(--space-12);
    padding-right: var(--space-12);
    text-align: center;
    overflow: visible;
    box-shadow: inset var(--border-width-hairline) 0 0 var(--border-divider);
  }

  > thead > tr > [data-kind="number"],
  > tbody > tr > [data-kind="number"] {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  > tbody > tr > [data-kind="tabular"] {
    font-variant-numeric: tabular-nums;
  }

  &[data-clickable="true"] > tbody > tr {
    cursor: pointer;
  }
  &[data-clickable="true"] > tbody > tr:hover > td {
    --row-layer: var(--state-hover);
  }
  /* .table tbody tr.table-row.sel (reference.html:1711-1715) */
  > tbody > tr[data-selected="true"] > td,
  > tbody > tr[data-selected="true"]:hover > td,
  > tbody > tr[data-open="true"] > td,
  > tbody > tr[data-open="true"]:hover > td {
    --row-layer: var(--state-selected);
    transition: none;
  }
  > tbody > tr[data-selected="true"] > td:first-child {
    box-shadow: inset var(--border-width-rule) 0 0 var(--brand-fill);
  }

  /* A selected row keeps its selected layer while pressed or focused. */
  &[data-clickable="true"] > tbody > tr:not([data-selected="true"]):not([data-open="true"]):active > td,
  > tbody > tr:not([data-selected="true"]):not([data-open="true"]):has(a:focus-visible) > td {
    --row-layer: var(--state-press);
  }

  /* The comment popover hangs out of its cell, as the reference's inline-add does. */
  > tbody > tr > td:has([aria-haspopup]) {
    overflow: visible;
  }
`;

/* The reference shows the ID as plain cell text: the row is the target. */
export const TradeLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &:focus-visible {
    outline: none;
    box-shadow: none;
  }

  /* The reference's :focus-visible press layer is suppressed on selected/open
     rows; give the link its own ring there so keyboard focus stays visible. */
  tr[data-selected="true"] &:focus-visible,
  tr[data-open="true"] &:focus-visible {
    box-shadow: var(--focus-ring-inset);
    border-radius: var(--radius-mark);
    corner-shape: var(--corner-shape-round);
  }
`;
