import styled from "styled-components";
import { tintLayer } from "../shared/tint";

/* .avatar-button (reference.html:832-849). */
export const Root = styled.button`
  ${tintLayer}
  --tint-hover: var(--state-ghost-hover);
  --tint-press: var(--state-ghost-press);
  --radius-inner: max(var(--radius-mark), calc(var(--radius-control) - var(--space-4)));
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  flex: 0 0 auto;
  height: var(--control-md-height);
  padding: calc(var(--space-4) - var(--border-width-hairline));
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-control);
  background: none;
  color: var(--fg-secondary);
  font-family: inherit;
  cursor: pointer;

  &[data-size="sm"] {
    --radius-inner: max(var(--radius-mark), calc(var(--radius-small) - var(--space-2)));
    height: var(--control-sm-height);
    padding: calc(var(--space-2) - var(--border-width-hairline));
    border-radius: var(--radius-small);
  }
  &[data-size="lg"] {
    --radius-inner: max(var(--radius-mark), calc(var(--radius-control-lg) - var(--space-6)));
    height: var(--control-lg-height);
    padding: calc(var(--space-6) - var(--border-width-hairline));
    border-radius: var(--radius-control-lg);
  }
  &[data-tone="secondary"] {
    border-color: var(--border-default);
    background: var(--bg-default);
  }

  &:disabled {
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }
`;

export const Chev = styled.span`
  display: inline-flex;
  flex: 0 0 auto;
  color: var(--fg-tertiary);

  > svg {
    width: var(--control-md-font-size);
    height: var(--control-md-font-size);
  }

  [data-size="sm"] > & > svg {
    width: var(--control-sm-font-size);
    height: var(--control-sm-font-size);
  }

  [aria-expanded="true"] > & {
    color: var(--fg-default);
  }
`;
