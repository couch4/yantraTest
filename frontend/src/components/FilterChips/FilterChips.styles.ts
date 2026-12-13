import styled from "styled-components";

/* .chips (reference.html:2174) */
export const Row = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding: var(--space-8) var(--space-12);
  background: var(--bg-default);
`;

/*
 * .token[data-kind="removable"][data-tone="subtle"][data-color="neutral"][data-size="sm"]
 * (reference.html:876-911). A span: only the remove button is interactive.
 */
export const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  white-space: nowrap;
  height: var(--control-sm-height);
  padding: 0 var(--space-2) 0 var(--space-6);
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-small);
  background: var(--bg-tint);
  color: var(--fg-secondary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  font-variant-numeric: tabular-nums;
`;

/* .token .fk (reference.html:886) */
export const Key = styled.span`
  color: var(--fg-tertiary);
`;

/* .token-remove (reference.html:915-919) with the shared ::after tint layer */
export const Remove = styled.button`
  --tint: transparent;

  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: var(--icon-size-16);
  height: var(--icon-size-16);
  margin-left: var(--space-2);
  padding: 0;
  border: 0;
  border-radius: var(--radius-mark);
  background: none;
  color: var(--fg-tertiary);
  /* Glyph is 1em of the chip's meta size (reference: 12px), not the UA button size. */
  font-size: inherit;
  cursor: pointer;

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
    --tint: var(--state-hover);
  }
  &:active,
  &:focus-visible {
    --tint: var(--state-press);
  }
  &:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }

  svg {
    width: 1em;
    height: 1em;
  }
`;

/* .link[data-color="brand"][data-size="sm"].chips-clear (reference.html:857-869, 2176) */
export const Clear = styled.button`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  margin-left: var(--space-4);
  padding: 0;
  border: 0;
  background: none;
  color: var(--fg-link);
  font-family: inherit;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  text-align: left;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
  &:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
    text-decoration: underline;
    background: var(--state-press);
    border-radius: var(--radius-mark);
  }
`;
