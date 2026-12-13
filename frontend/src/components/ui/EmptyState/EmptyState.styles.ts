import styled from "styled-components";

/* .empty-state (reference.html:2240-2245). No frame: it sits flush in its parent. */
export const Root = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  min-width: 0;
  text-align: center;
  color: var(--fg-tertiary);

  /* .empty-state[data-align="start"] (2241) */
  &[data-align="start"] {
    align-items: flex-start;
    text-align: start;
  }

  &[data-size="md"] {
    padding: var(--space-stack-loose) var(--space-16);
    font-size: var(--text-body);
    line-height: var(--text-body-line-height);
    font-weight: var(--text-body-weight);
    letter-spacing: var(--text-body-tracking);
  }

  &[data-size="sm"] {
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
    letter-spacing: var(--text-meta-tracking);
  }
`;

export const Heading = styled.p`
  margin: 0;
  font-weight: var(--weight-semibold);
  color: var(--fg-secondary);
`;

export const Text = styled.p`
  margin: 0;
`;
