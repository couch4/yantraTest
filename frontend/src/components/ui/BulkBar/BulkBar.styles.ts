import styled from "styled-components";

/*
 * .bulk-bar (reference.html:2120-2128). The inverse surface that appears over
 * the table while rows are selected.
 */
export const Root = styled.div`
  position: relative;
  z-index: var(--layer-raised);
  box-sizing: border-box;
  min-height: calc(var(--control-md-height) + 2 * var(--space-8));
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-12);
  flex-wrap: wrap;
  padding: var(--space-8) var(--space-16);
  background: var(--bg-inverse);
  color: var(--fg-inverse);
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
`;

export const Count = styled.span`
  font-weight: var(--weight-semibold);
`;

export const Actions = styled.span`
  display: flex;
  align-items: center;
  gap: var(--space-8);
  flex-wrap: wrap;
`;
