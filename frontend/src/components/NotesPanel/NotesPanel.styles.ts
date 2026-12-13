import styled from "styled-components";

/* .event-log-list (reference.html:2947) */
export const List = styled.ol`
  display: grid;
  gap: var(--space-stack-tight);
  margin: var(--space-row-y) 0 0;
  padding: 0;
  list-style: none;
`;

/* .event-log-none (2949) */
export const None = styled.div`
  margin: var(--space-stack-tight) 0 0;
`;

/* Inferred: a failed save, under the comment box. */
export const Error = styled.p`
  margin: var(--space-stack-tight) 0 0;
  color: var(--status-danger-on-subtle);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
`;

/* .resource-row-in (2845) */
export const Row = styled.div`
  flex: 1 1 auto;
  display: flex;
  align-items: flex-start;
  gap: var(--space-row-y);
  min-width: 0;
`;

/*
 * .resource-row-i (2846) at data-color="success" (2849), the note role's tile
 * (LOG_ROLE.note). --tile-lg is --icon-size-32 in the reference (647).
 */
export const Tile = styled.span`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--icon-size-32);
  height: var(--icon-size-32);
  border-radius: var(--radius-inner, var(--radius-control));
  background: var(--status-success-subtle);
  color: var(--status-success-fg);
`;

/* .resource-row-t (2850) */
export const Text = styled.span`
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

/* .resource-row-n at data-kind="event" (2851-2852). pre-wrap is inferred: notes keep their line breaks. */
export const Content = styled.span`
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
  letter-spacing: var(--text-body-compact-tracking);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

/* .resource-row-m (2854) */
export const Meta = styled.span`
  color: var(--fg-secondary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;
