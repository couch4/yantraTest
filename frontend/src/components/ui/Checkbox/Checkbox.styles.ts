import styled from "styled-components";

/*
 * .cb (reference.html:1508-1533). A native input restyled with appearance:none,
 * so checked, disabled and focus come from the browser. The tick is a masked
 * ::before. Sizes come from data-size, like the reference.
 */
const DASH =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12H18'/%3E%3C/svg%3E\")";

const TICK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 13L9 17L19 7'/%3E%3C/svg%3E\")";

export const Root = styled.input`
  --cb-size: var(--control-md-box-size);

  appearance: none;
  -webkit-appearance: none;
  width: var(--cb-size);
  height: var(--cb-size);
  margin: 0;
  flex: 0 0 auto;
  display: inline-grid;
  place-content: center;
  border: var(--border-width-hairline) solid var(--border-control);
  border-radius: var(--radius-mark);
  corner-shape: var(--corner-shape-round);
  background: var(--bg-default);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--easing-standard),
    border-color var(--duration-fast) var(--easing-standard);

  &[data-size="sm"] {
    --cb-size: var(--control-sm-box-size);
  }
  &[data-size="lg"] {
    --cb-size: var(--control-lg-box-size);
  }

  &:hover {
    border-color: var(--border-strong);
  }
  &:checked,
  &[data-mixed="true"] {
    background: var(--brand-control);
    border-color: var(--brand-control);
  }
  &:focus-visible {
    border-color: var(--border-strong);
  }
  &:disabled {
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }

  &::before {
    content: "";
    width: calc(var(--cb-size) - 2 * var(--border-width-hairline));
    height: calc(var(--cb-size) - 2 * var(--border-width-hairline));
    background: var(--brand-on-control);
    opacity: 0;
    transition: opacity var(--duration-fast) var(--easing-standard);
    -webkit-mask: ${TICK} center / contain no-repeat;
    mask: ${TICK} center / contain no-repeat;
  }
  &:checked::before {
    opacity: 1;
  }
  &[data-mixed="true"]::before {
    opacity: 1;
    -webkit-mask: ${DASH} center / contain no-repeat;
    mask: ${DASH} center / contain no-repeat;
  }
`;
