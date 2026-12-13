import styled from "styled-components";

/*
 * .inline-add (reference.html:1862-1887). A text-like button for an empty
 * table cell. Its rest and hover glyphs are both in the DOM; CSS swaps them on
 * hover and focus-visible, as the reference does.
 */
export const Root = styled.button`
  display: inline-grid;
  grid-auto-flow: column;
  align-items: center;
  gap: var(--space-4);
  width: auto;
  max-width: calc(100% + var(--space-8));
  height: var(--control-sm-height);
  padding: 0 var(--space-8);
  margin-left: calc(-1 * var(--space-8));
  border: 0;
  border-radius: var(--radius-small);
  background: none;
  white-space: nowrap;
  font-family: inherit;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  text-align: left;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: var(--fg-default);
  }
  &:focus-visible {
    box-shadow: var(--focus-ring);
  }
  &:disabled {
    color: var(--fg-disabled);
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }

  & > [data-part="hover"] {
    display: none;
  }
  &:hover > [data-part="hover"],
  &:focus-visible > [data-part="hover"] {
    display: inline-flex;
  }
  &:hover > [data-part="rest"],
  &:focus-visible > [data-part="rest"] {
    display: none;
  }
  svg {
    flex: 0 0 auto;
  }

  &[data-filled] {
    display: flex;
    width: 100%;
    height: auto;
    padding: 0;
    margin-left: 0;
    border-radius: var(--radius-mark);
    color: var(--fg-default);
  }
`;

export const Glyph = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  min-width: 0;
`;

export const Text = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
