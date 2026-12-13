import styled from "styled-components";

/*
 * .tip (reference.html:2297-2309). Shown on hover or keyboard focus of the
 * wrapper, so it works without JS positioning.
 */
export const Wrap = styled.span`
  position: relative;
  display: inline-flex;

`;

export const Bubble = styled.span`
  position: fixed;
  transform: translate(-50%, calc(-100% - var(--space-6)));
  z-index: var(--layer-tooltip);
  box-sizing: border-box;
  max-width: 260px;
  padding: var(--space-4) var(--space-8);
  border-radius: var(--radius-control);
  background: var(--bg-inverse);
  color: var(--fg-inverse);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  box-shadow: var(--elevation-mid);
  opacity: 1;
  pointer-events: none;
`;

/* .tip .tipb — a block inside a rich tooltip body. */
export const TipBlock = styled.span`
  display: block;

  & + & {
    margin-top: var(--space-8);
  }

  b {
    display: block;
    font-weight: var(--text-label-weight);
    font-size: var(--text-label);
    line-height: var(--text-label-line-height);
  }

  i {
    display: block;
    font-style: normal;
    opacity: 0.72;
  }
`;
