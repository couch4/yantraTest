import styled from "styled-components";
import { tintLayer } from "../shared/tint";

/*
 * .button (reference.html:764-806, tints 2373-2428).
 * Variants are data attributes, as in the reference, so no style depends on a
 * runtime interpolation.
 */
export const Root = styled.button`
  ${tintLayer}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  flex: 0 0 auto;
  height: var(--control-md-height);
  padding: 0 var(--space-12);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-control);
  background: var(--bg-default);
  color: var(--fg-default);
  font-family: inherit;
  font-size: var(--text-control);
  line-height: var(--text-control-line-height);
  font-weight: var(--text-control-weight);
  white-space: nowrap;
  cursor: pointer;

  > svg {
    flex: 0 0 auto;
    width: 1em;
    height: 1em;
  }

  &[data-size="sm"] {
    height: var(--control-sm-height);
    padding: 0 var(--space-8);
    border-radius: var(--radius-small);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  }
  &[data-size="lg"] {
    height: var(--control-lg-height);
    padding: 0 var(--space-16);
    border-radius: var(--radius-control-lg);
  }
  &[data-block] {
    width: 100%;
  }
  &[data-count] {
    overflow: visible;
  }

  /* primary */
  &[data-tone="primary"] {
    --tint-hover: var(--state-hover-on-fill);
    --tint-press: var(--state-press-on-fill);
  }
  &[data-tone="primary"]::after {
    inset: calc(-1 * var(--border-width-hairline));
  }
  &[data-tone="primary"][data-color="brand"] {
    border-color: var(--brand-control);
    background: var(--brand-control);
    color: var(--brand-on-control);
  }
  &[data-tone="primary"][data-color="neutral"] {
    --tint-hover: var(--state-hover-on-inverse);
    --tint-press: var(--state-press-on-inverse);
    border-color: var(--bg-inverse);
    background: var(--bg-inverse);
    color: var(--fg-inverse);
  }
  &[data-tone="primary"][data-color="danger"] {
    border-color: var(--status-danger-fill-strong);
    background: var(--status-danger-fill-strong);
    color: var(--status-danger-on-fill);
  }

  /* secondary */
  &[data-tone="secondary"][data-color="brand"] {
    --tint-hover: var(--brand-hover);
    --tint-press: var(--brand-press);
    color: var(--fg-link);
    border-color: var(--brand-border-subtle);
  }
  &[data-tone="secondary"][data-color="danger"] {
    --tint-hover: var(--status-danger-hover);
    --tint-press: var(--status-danger-press);
    color: var(--status-danger-fg);
    border-color: var(--status-danger-border-subtle);
  }

  /* ghost */
  &[data-tone="ghost"] {
    --tint-hover: var(--state-ghost-hover);
    --tint-press: var(--state-ghost-press);
    background: none;
    border-color: transparent;
    color: var(--fg-secondary);
  }
  &[data-tone="ghost"][data-color="brand"] {
    --tint-hover: var(--brand-ghost-hover);
    --tint-press: var(--brand-ghost-press);
    color: var(--fg-link);
  }
  &[data-tone="ghost"][data-color="danger"] {
    --tint-hover: var(--status-danger-ghost-hover);
    --tint-press: var(--status-danger-ghost-press);
    color: var(--status-danger-fg);
  }
  &[data-tone="ghost"][aria-expanded="true"] {
    color: var(--fg-default);
    border-color: var(--border-strong);
  }

  /* pressed (toggle) */
  &:not([data-tone="primary"])[aria-pressed="true"] {
    --tint-hover: var(--brand-hover);
    --tint-press: var(--brand-press);
    background: var(--brand-tint);
    border-color: var(--brand-border);
    color: var(--fg-link-on-brand);
  }
  &[data-tone="ghost"][aria-pressed="true"] {
    --tint-hover: var(--brand-ghost-hover);
    --tint-press: var(--brand-ghost-press);
  }

  /* inverse surface (reference.html:802-805, tints 2380) */
  &[data-surface="inverse"]:not([data-tone="primary"]) {
    --tint-hover: var(--state-hover-on-inverse);
    --tint-press: var(--state-press-on-inverse);
  }
  &[data-surface="inverse"][data-tone="secondary"] {
    background: transparent;
    border-color: var(--border-inverse);
    color: var(--fg-inverse);
  }
  &[data-surface="inverse"][data-tone="ghost"] {
    color: var(--fg-inverse);
  }
  &[data-surface="inverse"][data-tone="ghost"][data-color="brand"] {
    color: var(--fg-link-on-inverse);
  }
  &[data-surface="inverse"][data-tone="primary"][data-color="brand"] {
    background: var(--brand-fill);
    border-color: var(--brand-fill);
    color: var(--brand-on-fill);
  }

  &:disabled {
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }
  &[data-tone="secondary"]:disabled {
    color: var(--fg-disabled);
    border-color: var(--border-divider);
  }
`;

/* .button .chev (reference.html:773, 2465) */
export const Chev = styled.span`
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  color: var(--fg-tertiary);

  > svg {
    width: 1em;
    height: 1em;
  }
`;
