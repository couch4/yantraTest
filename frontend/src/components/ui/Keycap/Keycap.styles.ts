import styled from "styled-components";

/* .keycap (reference.html:965-969). The reference's padding is calc(6px + 1px); kept as written. */
export const Root = styled.kbd`
  display: inline-block;
  box-sizing: border-box;
  padding: var(--space-2) calc(var(--space-6) + var(--space-1));
  border-radius: var(--radius-mark);
  corner-shape: var(--corner-shape-round);
  background: var(--bg-tint);
  color: var(--fg-secondary);
  font-family: inherit;
  font-size: var(--text-mark);
  line-height: var(--text-mark-line-height);
  font-weight: var(--weight-regular);
  font-variant-numeric: tabular-nums;

  &[data-size="sm"] {
    padding: var(--space-2) calc(var(--space-4) + var(--space-1));
    font-size: var(--font-size-10);
    line-height: var(--line-height-12);
  }
`;
