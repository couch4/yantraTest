import styled from "styled-components";

/* .source-band[data-open] (reference.html:1904-1910) */
export const Band = styled.div`
  background: var(--bg-default);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

/* .source-band-row + .collapsible-trigger[data-size="xl"] height */
export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-8);
  height: var(--row-xl);
  padding: 0 var(--space-12);
`;

/* .source-band-name (reference.html:1920). 200px / 120px are the reference's raw values. */
export const Name = styled.h1`
  flex: 0 1 200px;
  min-width: 120px;
  margin: 0;
  padding-right: var(--space-8);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-default);
  font-size: var(--text-heading);
  line-height: var(--text-heading-line-height);
  font-weight: var(--text-heading-weight);
  letter-spacing: var(--text-heading-tracking);
`;

/* .source-band-stats + .source-band-stat (reference.html:1923-1926) */
export const Stats = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-8);
  flex: 1 1 auto;
  min-width: 0;
  margin-right: var(--space-4);
  padding: var(--space-4) 0;
`;

/*
 * .token[data-tone="ghost"][data-size="xs"] inside .source-band-stat-item
 * (reference.html:876-912, 1931-1943), with the shared ::after tint layer
 * (reference.html:2355-2369). Colour comes from [data-color].
 */
export const Token = styled.button`
  --token-fg: var(--fg-secondary);
  --count-ink: var(--fg-default);
  --tint-hover: var(--state-ghost-hover);
  --tint-press: var(--state-ghost-press);
  --tint: transparent;

  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  flex: 0 0 auto;
  white-space: nowrap;
  height: var(--control-xs-height);
  padding: 0 var(--space-4);
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-small);
  background: none;
  color: var(--token-fg);
  font-family: inherit;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    background-color var(--duration-quick) var(--easing-standard),
    color var(--duration-quick) var(--easing-standard);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    pointer-events: none;
    background: var(--tint);
    transition: background var(--duration-quick) var(--easing-standard);
  }

  &:hover {
    --tint: var(--tint-hover);
  }
  &:active {
    --tint: var(--tint-press);
  }
  &:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
    --tint: var(--tint-press);
  }

  b {
    min-width: 2ch;
    text-align: right;
    color: var(--count-ink);
    font-weight: var(--weight-semibold);
    font-variant-numeric: tabular-nums;
  }

  &[data-color="warning"] {
    --token-fg: var(--status-warning-fg);
    --count-ink: var(--status-warning-fg);
    --tint-hover: var(--status-warning-ghost-hover);
    --tint-press: var(--status-warning-ghost-press);
  }
  &[data-color="danger"] {
    --token-fg: var(--status-danger-fg);
    --count-ink: var(--status-danger-fg);
    --tint-hover: var(--status-danger-ghost-hover);
    --tint-press: var(--status-danger-ghost-press);
  }

  /*
   * No [aria-pressed="true"] fill: reference.html renders band status chips
   * as plain ghost tokens even when their status filter is active. The
   * selection shows in the filter bar instead. aria-pressed stays on the
   * element for assistive tech.
   */
`;

/* .source-band-count (reference.html:1967-1968) */
export const Count = styled.p`
  flex: 0 0 auto;
  margin: 0;
  white-space: nowrap;
  color: var(--fg-default);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);

  b {
    font-weight: var(--weight-semibold);
    font-variant-numeric: tabular-nums;
  }
`;
