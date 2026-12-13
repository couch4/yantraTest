import { css } from "styled-components";

/*
 * Interaction tint layer, shared by every pressable control.
 * Reference: the `:where(.button, .icon-button, .avatar-button, .tab, …)` block
 * (design/reference.html:2358-2378). A ::after overlay is painted with --tint,
 * and :hover / :active / :focus-visible swap which tint it reads. The overlay
 * keeps the control's own fill intact and never changes layout.
 *
 * Variants override --tint-hover / --tint-press / --tint-focus on the element.
 */
export const tintLayer = css`
  position: relative;
  isolation: isolate;
  --tint-rest: transparent;
  --tint-hover: var(--state-hover);
  --tint-press: var(--state-press);
  --tint-focus: var(--tint-press);
  --tint: var(--tint-rest);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    corner-shape: inherit;
    pointer-events: none;
    background: var(--tint);
    transition: background var(--duration-quick) var(--easing-standard);
  }

  &:hover {
    --tint: var(--tint-hover);
  }
  &:active {
    --tint: var(--tint-press);
  }
  &:is(:disabled, [aria-disabled="true"]):is(:hover, :active) {
    --tint: transparent;
  }
  &:focus-visible {
    --tint: var(--tint-focus);
  }

  /* An open menu holds the hover tint; hovering it presses. */
  &[aria-expanded="true"] {
    --tint: var(--state-hover);
  }
  &[aria-expanded="true"]:hover {
    --tint: var(--state-press);
  }
`;
