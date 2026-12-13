import styled from "styled-components";

/* .field-box (reference.html:973-978): the bordered frame around a field. */
export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;
`;

export const Label = styled.label`
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  letter-spacing: var(--text-meta-tracking);
  color: var(--fg-secondary);
`;

export const Box = styled.div`
  background: var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-control);
  border-radius: var(--radius-control);
  transition: box-shadow var(--duration-quick) var(--easing-standard);

  &:hover,
  &:focus-within {
    border-color: var(--border-strong);
  }
  &[data-invalid="true"] {
    border-color: var(--status-danger-border);
  }
  &[data-disabled="true"] {
    opacity: var(--state-disabled-opacity);
  }
`;

export const Input = styled.textarea`
  display: block;
  width: 100%;
  min-height: var(--row-tall);
  box-sizing: border-box;
  margin: 0;
  padding: var(--space-8);
  border: 0;
  background: transparent;
  color: var(--fg-default);
  font-family: inherit;
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
  resize: vertical;
  outline: none;

  &:focus-visible {
    box-shadow: var(--focus-ring-inset);
  }
  &::placeholder {
    color: var(--fg-tertiary);
  }
  &:disabled {
    cursor: default;
  }
`;
