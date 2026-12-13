import styled from "styled-components";

export const Root = styled.div`
  display: grid;
  gap: var(--space-8);
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-8);
`;

export const Count = styled.span`
  margin-right: auto;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  font-variant-numeric: tabular-nums;
  color: var(--fg-tertiary);

  &[data-over="true"] {
    color: var(--status-danger-on-subtle);
  }
`;
