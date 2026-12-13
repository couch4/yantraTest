import styled from "styled-components";

/* .message-thread (reference.html:2939) */
export const Thread = styled.ol`
  display: grid;
  /* minmax(0, …) so a card's nowrap address can't widen the column past the drawer. */
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-stack-tight);
  margin: 0;
  padding: 0;
  list-style: none;
`;

/* .message-card-from (2888) */
export const EmailCardFrom = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: var(--line-height-16);
`;

/* .message-card-w (2889) */
export const EmailCardSender = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
  letter-spacing: var(--text-body-compact-tracking);
`;

/* .message-card-a (2890) */
export const EmailCardAddress = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  font-variant-numeric: tabular-nums;
`;

/* .drawer-sep (2757) */
export const EmailCardSeparator = styled.span`
  margin: 0 var(--space-4);
  color: var(--fg-tertiary);
`;

/* .message-card-s (2892-2893). It sits in the fold body, spaced like the keep row it replaces. */
export const EmailCardSubject = styled.p`
  margin: 0 0 var(--frame-pad);
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
  letter-spacing: var(--text-body-compact-tracking);
  overflow-wrap: anywhere;
`;

/* .message-card-h (2900-2903): To / Cc */
export const EmailCardRecipients = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-2) var(--space-stack-tight);
  margin: 0 0 var(--space-stack-tight);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);

  dt {
    color: var(--fg-tertiary);
  }
  dd {
    margin: 0;
    color: var(--fg-tertiary);
    overflow-wrap: anywhere;
  }
`;

/* .message-card-b (2904-2905) */
export const EmailCardBody = styled.p`
  margin: 0;
  padding-top: var(--space-row-y);
  border-top: var(--border-width-hairline) solid var(--border-divider);
  color: var(--fg-secondary);
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
  letter-spacing: var(--text-body-tracking);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;
