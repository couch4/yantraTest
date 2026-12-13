import styled from "styled-components";

/* .control-count (reference.html:1383-1390). Shared by Button and IconButton. */
export const Count = styled.span`
  position: absolute;
  /* gap: reference --control-count-inset is -5px, no token */
  top: -5px;
  right: -5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--icon-size-16);
  height: var(--icon-size-16);
  padding: 0 var(--space-4);
  border: var(--border-width-rule) solid var(--bg-default);
  border-radius: var(--radius-pill);
  corner-shape: var(--corner-shape-round);
  background: var(--status-danger-fill-strong);
  color: var(--status-danger-on-fill);
  font-size: var(--font-size-10);
  line-height: var(--line-height-12);
  font-weight: var(--text-mark-weight);
  font-variant-numeric: tabular-nums;
  pointer-events: none;
`;
