import styled from "styled-components";

/* Flat drawer pane: .drawer (reference.html:1673). No border or radius. */
export const Wrap = styled.div`
  background: var(--bg-default);
  min-width: 0;
`;

/* .page-head[data-size="drawer"] (reference.html:2591-2621) */
export const Header = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-stack-tight);
  min-width: 0;
  padding: var(--space-row-y);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

export const Main = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

export const Id = styled.p`
  margin: 0;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--fg-default);
  font-size: var(--text-heading-lg);
  line-height: var(--text-heading-lg-line-height);
  font-weight: var(--text-heading-lg-weight);
  letter-spacing: var(--text-heading-lg-tracking);

  /* Focus lands here when the drawer opens; #dwtitle (reference.html:2408) shows no ring. */
  &:focus-visible {
    box-shadow: none;
  }
`;

/* .page-head-tags (reference.html:2614) */
export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-4);
`;

/* .page-head-end at data-size="drawer" (2619, 2621) */
export const End = styled.div`
  flex: 0 0 auto;
  display: flex;
  align-items: flex-start;
  gap: var(--space-8);
`;

/* Announced to screen readers only: the glyph column's header text. */
export const VisuallyHidden = styled.span`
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

/* .table-scroll.table-frame (reference.html:1750, 1842). Inside the drawer
   --radius-inner is unset, so the frame takes --radius-control. */
export const TableFrame = styled.div`
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  background: var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-control);
`;

/* .table[data-kind="framed"][data-sizing="content"][data-size="auto"]
   (reference.html:1691-1703, 1751-1756, 1768-1769): the drawer's EVID_TBL table. */
export const Table = styled.table`
  table-layout: auto;
  width: max-content;
  min-width: 100%;
  border-collapse: collapse;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);

  th,
  td {
    padding: var(--space-8) var(--space-12);
    border-bottom: var(--border-width-hairline) solid var(--border-divider);
    vertical-align: middle;
    text-align: left;
    white-space: nowrap;
  }

  thead th {
    height: var(--row-md);
    background: var(--bg-subtle);
    color: var(--fg-tertiary);
    font: inherit;
  }

  tbody th,
  tbody td {
    color: var(--fg-default);
    font: inherit;
  }

  tbody tr:last-child > * {
    border-bottom: 0;
  }

  td[data-numeric] {
    font-variant-numeric: tabular-nums;
  }

  /* .table-cell[data-kind="glyph"] (reference.html:1805-1807): the icon column
     hugs its content and, in a framed auto table, loses its right padding. */
  th[data-kind="glyph"],
  td[data-kind="glyph"] {
    width: 1px;
    padding-right: 0;
  }

  /* .table-cell[data-kind="glyph"] > .cgl (745): the glyph tracks the row's meta text. */
  td[data-kind="glyph"] > svg {
    width: 1em;
    height: 1em;
    vertical-align: middle;
  }

  /* tr.table-row[data-mark="muted"] (1720): agreeing fields sit quieter than a
     diff; td[data-mark="success"] (1727) keeps the check glyph green. */
  tbody tr[data-mark="muted"] > th,
  tbody tr[data-mark="muted"] > td {
    color: var(--fg-secondary);
  }

  tbody td[data-mark="success"] {
    color: var(--status-success-fg);
  }
`;
