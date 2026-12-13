import { motion } from "motion/react";
import styled from "styled-components";
import { tintLayer } from "../shared/tint";

/*
 * Selected-tab underline. Sits over the tab's transparent bottom border so the
 * tab's box doesn't change; a shared layoutId slides it between tabs.
 */
export const Indicator = styled(motion.span)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(-1 * var(--border-width-rule));
  height: var(--border-width-rule);
  background: var(--brand-fill);
  pointer-events: none;
`;

/* .tab-list (reference.html:1261-1263) */
export const List = styled.div`
  display: flex;
  gap: var(--space-16);

  &[data-kind="bar"] {
    padding: var(--space-8) var(--space-12) 0;
    background: var(--bg-default);
    border-bottom: var(--border-width-hairline) solid var(--border-divider);
  }
  &[data-kind="bar"][data-edge="flush"] {
    padding-inline: 0;
  }
`;

/* .tab (reference.html:1264-1274, tint 2414 and 2426) */
export const Tab = styled.button`
  ${tintLayer}
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  box-sizing: border-box;
  height: var(--control-md-height);
  padding: var(--space-6) 0;
  border: 0;
  border-bottom: var(--border-width-rule) solid transparent;
  background: none;
  color: var(--fg-secondary);
  font-family: inherit;
  font-size: var(--text-heading);
  line-height: var(--text-heading-line-height);
  font-weight: var(--text-heading-weight);
  letter-spacing: var(--text-heading-tracking);
  cursor: pointer;

  &::after {
    inset: 0 calc(-1 * var(--space-4)) var(--space-2);
    border-radius: var(--radius-mark);
    corner-shape: var(--corner-shape-round);
  }

  &[aria-selected="true"] {
    color: var(--fg-default);
  }
  &[aria-selected="true"]:hover {
    --tint: transparent;
  }
  &:disabled {
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }
`;
