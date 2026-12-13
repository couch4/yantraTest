import styled from "styled-components";
import { tintLayer } from "../shared/tint";

/* .icon-button (reference.html:809-854, tints 2373-2385). */
export const Root = styled.button`
  ${tintLayer}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: var(--control-md-height);
  height: var(--control-md-height);
  padding: 0;
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-control);
  background: none;
  color: var(--fg-secondary);
  font-family: inherit;
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
  cursor: pointer;

  --tint-hover: var(--state-ghost-hover);
  --tint-press: var(--state-ghost-press);

  > svg {
    display: block;
    width: var(--control-md-font-size);
    height: var(--control-md-font-size);
  }

  &[data-size="sm"] {
    width: var(--control-sm-height);
    height: var(--control-sm-height);
    border-radius: var(--radius-small);
  }
  &[data-size="sm"] > svg {
    width: var(--control-sm-font-size);
    height: var(--control-sm-font-size);
  }
  &[data-size="lg"] {
    width: var(--control-lg-height);
    height: var(--control-lg-height);
    border-radius: var(--radius-control-lg);
  }
  &[data-count] {
    overflow: visible;
  }

  &[data-tone="secondary"] {
    --tint-hover: var(--state-hover);
    --tint-press: var(--state-press);
    border-color: var(--border-default);
    background: var(--bg-default);
  }
  &[data-tone="primary"] {
    --tint-hover: var(--state-hover-on-fill);
    --tint-press: var(--state-press-on-fill);
    color: var(--brand-on-control);
  }
  /* The brand fill sits on a layer below the tint so hover can paint over it. */
  &[data-tone="primary"]::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    pointer-events: none;
    background: var(--brand-control);
  }

  &[data-color="brand"]:not([data-tone="primary"]) {
    --tint-hover: var(--brand-ghost-hover);
    --tint-press: var(--brand-ghost-press);
  }
  &[data-color="success"] {
    color: var(--status-success-fg);
    --tint-hover: var(--status-success-ghost-hover);
    --tint-press: var(--status-success-ghost-press);
  }
  &[data-color="danger"] {
    color: var(--status-danger-fg);
    --tint-hover: var(--status-danger-ghost-hover);
    --tint-press: var(--status-danger-ghost-press);
  }

  &[aria-pressed="true"],
  &[aria-expanded="true"] {
    color: var(--fg-default);
  }
  &[aria-pressed="true"]:not([data-tone="primary"]) {
    --tint-hover: var(--brand-hover);
    --tint-press: var(--brand-press);
    background: var(--brand-tint);
    border-color: var(--brand-border);
    color: var(--fg-link-on-brand);
  }
  /* data-glyph-state: the icon itself changes with state, so the fill does not. */
  &[data-glyph-state][aria-pressed="true"] {
    background: transparent;
    border-color: transparent;
    color: var(--fg-secondary);
  }

  &:disabled {
    opacity: var(--state-disabled-opacity);
    color: var(--fg-secondary);
    cursor: default;
  }
`;
