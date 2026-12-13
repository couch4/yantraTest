import styled from "styled-components";

/*
 * .badge (reference.html:921-944). Tone and variant come from data attributes
 * so per-row badges share one class.
 */
export const Root = styled.span`
  --badge-fill: var(--bg-tint);
  --badge-ink: var(--fg-secondary);
  --badge-line: var(--border-default);

  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  max-width: 100%;
  box-sizing: border-box;
  height: var(--control-xs-height);
  padding: 0 var(--space-4);
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-small);
  background: none;
  color: var(--badge-ink);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  /* Not in the reference (text-transform: none). Kept so status data reads
     "Dispute" rather than "dispute"; see the label decision. */
  text-transform: capitalize;

  &[data-tone="warn"] {
    --badge-fill: var(--status-warning-tint);
    --badge-ink: var(--status-warning-on-subtle);
    --badge-line: var(--status-warning-border-subtle);
  }
  &[data-tone="success"] {
    --badge-fill: var(--status-success-tint);
    --badge-ink: var(--status-success-on-subtle);
    --badge-line: var(--status-success-border-subtle);
  }
  &[data-tone="danger"] {
    --badge-fill: var(--status-danger-tint);
    --badge-ink: var(--status-danger-on-subtle);
    --badge-line: var(--status-danger-border-subtle);
  }
  /* muted has no reference counterpart: neutral fill with tertiary ink. */
  &[data-tone="muted"] {
    --badge-ink: var(--fg-tertiary);
  }

  &[data-variant="subtle"] {
    background: var(--badge-fill);
  }
  &[data-variant="outlined"] {
    border-color: var(--badge-line);
  }
`;

export const Label = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`;
