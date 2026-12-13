import styled, { css } from "styled-components";
import { tintLayer } from "../shared/tint";

/*
 * .frame (reference.html:2529-2576). A bordered, raised box with an optional head
 * row, a keep row and a body. Insets are data attributes, as in the reference.
 * Children get --radius-inner (2530, 2553) so a nested tile takes a smaller radius.
 */
export const Root = styled.div`
  --frame-pad: var(--space-row-y);
  min-width: 0;
  overflow: hidden;
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-inner, var(--radius-surface));

  > * {
    --radius-inner: max(var(--radius-mark), calc(var(--radius-surface) - var(--space-row-y)));
  }

  &[data-inset="loose"] {
    --frame-pad: var(--space-16);
  }
  &[data-inset="loose"] > * {
    --radius-inner: max(var(--radius-mark), calc(var(--radius-surface) - var(--space-16)));
  }
`;

/* .frame-headrow (2542) */
export const HeadRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-4);
`;

/*
 * .frame-head (2544). In loose/even frames it pads like the body and
 * top-aligns its content (2554, 2561).
 */
const headBox = css`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--space-stack-tight);
  padding: var(--space-stack-tight) var(--space-row-y);

  [data-inset="loose"] > * > & {
    padding: var(--space-16);
    align-items: flex-start;
  }
  [data-inset="even"] > * > & {
    padding: var(--space-row-y);
    align-items: flex-start;
  }
`;

export const Head = styled.div`
  ${headBox}
`;

/*
 * The fold trigger: .collapsible-trigger (1142-1149) at data-size="auto" (1154),
 * data-weight="regular" (1158), carrying .frame-head's box. Tint from the shared
 * :where(.collapsible-trigger, …) block (2355-2407); focus shows the press tint
 * and no ring (2408).
 */
export const FoldTrigger = styled.button`
  ${tintLayer}
  ${headBox}
  width: 100%;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
  color: var(--fg-default);
  font-family: inherit;
  font-size: var(--text-heading);
  line-height: var(--text-heading-line-height);
  font-weight: var(--weight-regular);
  letter-spacing: var(--text-heading-tracking);
  transition: color var(--duration-quick) var(--easing-standard);

  &:focus-visible {
    box-shadow: none;
  }

  /* tintLayer holds a hover tint on [aria-expanded="true"] for menus; an open fold rests clear. */
  &[aria-expanded="true"] {
    --tint: var(--tint-rest);
  }
  &[aria-expanded="true"]:hover {
    --tint: var(--tint-hover);
  }
  &[aria-expanded="true"]:active {
    --tint: var(--tint-press);
  }
  &[aria-expanded="true"]:focus-visible {
    --tint: var(--tint-focus);
  }
`;

/* .collapsible-label (1169) + .frame-head-label top-aligned in loose/even (2555, 2562) */
export const HeadLabel = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--space-8);
`;

/* .collapsible-trail (1172) holding .chev (1165-1168, glyph 1em at 740) */
export const Chevron = styled.span`
  margin-left: auto;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  color: var(--fg-tertiary);

  > svg {
    width: 1em;
    height: 1em;
  }

  [aria-expanded="false"] > & > svg {
    transform: rotate(-90deg);
  }
`;

/* .frame-keep (2546, 2556) */
export const Keep = styled.div`
  padding: 0 var(--frame-pad) var(--space-stack-tight);

  [data-inset="loose"] > & {
    padding-bottom: var(--space-16);
  }
  [data-inset="even"] > & {
    padding-bottom: var(--space-row-y);
  }
`;

/* .frame-body (2547-2548, 2557-2560) */
export const Body = styled.div`
  padding: var(--frame-pad);

  [data-head] > &,
  [data-head] > * > * > & {
    padding-top: 0;
  }
`;

/* .collapsible-body / .collapsible-in (2523-2526): a 0fr↔1fr row so the fold animates its height. */
export const FoldBody = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr;
  transition: grid-template-rows var(--duration-moderate) var(--easing-standard);

  &[data-shut] {
    grid-template-rows: 0fr;
  }
`;

export const FoldInner = styled.div`
  overflow: hidden;
  min-height: 0;

  [data-shut] > & {
    visibility: hidden;
  }
`;
