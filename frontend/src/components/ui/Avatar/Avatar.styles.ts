import styled from "styled-components";

/* .avatar (reference.html:2210-2225) */
export const Root = styled.span`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  background: var(--avatar-fill, transparent);

  &[data-size="xs"] {
    width: var(--control-xs-height);
    height: var(--control-xs-height);
    border-radius: var(--radius-inner, var(--radius-small));
    corner-shape: var(--corner-shape-round);
  }
  &[data-size="sm"] {
    width: var(--control-sm-height);
    height: var(--control-sm-height);
    border-radius: var(--radius-inner, var(--radius-small));
  }
  &[data-size="md"] {
    width: var(--control-md-height);
    height: var(--control-md-height);
    border-radius: var(--radius-inner, var(--radius-control));
  }
  &[data-size="lg"] {
    width: var(--control-lg-height);
    height: var(--control-lg-height);
    border-radius: var(--radius-inner, var(--radius-control-lg));
  }

  &[data-color="brand"] {
    --avatar-fill: var(--brand-tint);
    color: var(--brand-fg);
  }
  &[data-color="purple"] {
    --avatar-fill: var(--category-03-tint);
    color: var(--category-03-fg);
  }
  &[data-color="cyan"] {
    --avatar-fill: var(--category-05-tint);
    color: var(--category-05-fg);
  }
  &[data-color="info"] {
    --avatar-fill: var(--status-info-tint);
    color: var(--status-info-fg);
  }
  &[data-color="orange"] {
    --avatar-fill: var(--category-02-tint);
    color: var(--category-02-fg);
  }
  &[data-tone="outlined"] {
    background: transparent;
    color: var(--fg-tertiary);
    box-shadow: inset 0 0 0 var(--border-width-hairline) var(--border-control);
  }

  > svg {
    width: 1em;
    height: 1em;
  }
`;

export const Initials = styled.span`
  max-width: 100%;
  overflow: hidden;
  font-size: var(--font-size-10);
  line-height: var(--line-height-12);
  font-weight: var(--text-mark-weight);
  letter-spacing: var(--tracking-tight);
`;
