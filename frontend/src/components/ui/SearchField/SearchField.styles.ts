import styled from "styled-components";

/* .search-field (reference.html:1077-1086, 1009-1011) */
export const Root = styled.span`
  --search-field-w: 240px; /* gap: reference literal, no token */
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  width: var(--search-field-w);

  &[data-fill] {
    flex: 1 1 auto;
    min-width: 0;
    width: auto;
  }
  &:has(input:disabled) {
    opacity: var(--state-disabled-opacity);
  }
`;

/* .search-field > .cgl */
export const Glyph = styled.span`
  position: absolute;
  left: var(--space-8);
  top: 50%;
  display: flex;
  transform: translateY(-50%);
  color: var(--fg-tertiary);
  pointer-events: none;

  > svg {
    width: var(--control-md-font-size);
    height: var(--control-md-font-size);
  }
`;

/* .text-input.field-box (reference.html:973-995) with the search overrides at 1080 */
export const Input = styled.input`
  width: 100%;
  height: var(--control-md-height);
  padding: var(--space-4) calc(var(--control-sm-height) + 2 * var(--space-2)) var(--space-4)
    calc(var(--space-8) + var(--control-md-font-size) + var(--space-6));
  border: var(--border-width-hairline) solid var(--border-control);
  border-radius: var(--radius-control);
  background: var(--bg-default);
  color: var(--fg-default);
  font-family: inherit;
  font-size: var(--text-control);
  line-height: var(--text-control-line-height);
  font-weight: var(--text-control-weight);
  transition: box-shadow var(--duration-quick) var(--easing-standard);

  &::placeholder {
    color: var(--fg-placeholder);
  }
  &:hover,
  &:focus {
    border-color: var(--border-strong);
  }
  &:disabled {
    cursor: default;
  }

  &[data-size="sm"] {
    height: var(--control-sm-height);
    border-radius: var(--radius-small);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  }
  &[data-size="lg"] {
    height: var(--control-lg-height);
    border-radius: var(--radius-control-lg);
    padding-top: var(--space-8);
    padding-bottom: var(--space-8);
  }
`;

export const Clear = styled.span`
  position: absolute;
  right: var(--space-2);
  top: 50%;
  display: flex;
  transform: translateY(-50%);
`;

/* .search-field-shortcut: hidden while focused or when the clear button shows. */
export const Shortcut = styled.span`
  position: absolute;
  right: var(--space-4);
  top: 50%;
  display: flex;
  transform: translateY(-50%);
  pointer-events: none;

  [data-size="lg"] ~ & {
    right: var(--space-8);
  }
  ${Root}:focus-within & {
    display: none;
  }
`;
