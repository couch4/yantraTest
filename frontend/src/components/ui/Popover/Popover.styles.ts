import styled from "styled-components";

/* The anchor wraps the trigger; the portaled panel positions itself from its rect. */
export const Anchor = styled.span`
  display: inline-block;
`;

/* .dropdown-menu.popover (reference.html:1100-1105): a raised panel, portaled
   to the body and fixed-positioned so scrolling ancestors cannot clip it. */
export const Panel = styled.div<{ $placement: "top" | "bottom" }>`
  position: fixed;
  transform: translateY(${({ $placement }) =>
    $placement === "top" ? "calc(-100% - var(--space-4))" : "var(--space-4)"});
  z-index: var(--layer-popover);
  width: var(--popover-w, 300px);
  box-sizing: border-box;
  padding: var(--space-12);
  background: var(--bg-raised);
  color: var(--fg-default);
  border: var(--border-width-hairline) solid var(--border-divider);
  border-radius: var(--radius-surface);
  box-shadow: var(--elevation-high);
`;
