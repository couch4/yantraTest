import styled from "styled-components";

/* .drawer-module (reference.html:2760-2761) */
export const Root = styled.section`
  padding: var(--space-row-y);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);

  &:last-child {
    border-bottom: 0;
  }
`;

/* .drawer-module-cap (2762-2763), with .event-log-cap's glyph row (2946) */
export const Caption = styled.h2`
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin: 0 0 var(--space-stack-tight);
  color: var(--fg-tertiary);
  font-size: var(--text-caption);
  line-height: var(--text-caption-line-height);
  letter-spacing: var(--text-caption-tracking);
  font-weight: var(--text-caption-weight);
  text-transform: var(--text-caption-transform);
  font-variant-numeric: tabular-nums;

  > svg {
    flex: 0 0 auto;
  }
`;

/* .drawer-module-meta (2764) */
export const Meta = styled.p`
  margin: 0 0 var(--space-stack-tight);
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
`;

/* .drawer-module-body (2765) */
export const Body = styled.div`
  display: grid;
  gap: var(--space-stack-tight);
  min-width: 0;
`;
