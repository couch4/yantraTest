import styled, { keyframes } from "styled-components";

/* .side-panel (reference.html:2624-2625) inside .drawer (1673-1677) */
export const Panel = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: var(--bg-default);
  border-inline-start: var(--border-width-hairline) solid var(--border-divider);
`;

/* .drawer-top (reference.html:2744) */
export const Top = styled.div`
  flex: 0 0 auto;
`;

/* .side-panel-body (reference.html:2631) */
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  scroll-padding-block: var(--space-6);
`;

/* .drawer-panel (reference.html:2745) */
export const TabPanel = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`;

/* busypulse (reference.html:2466-2467). 1200ms is the reference's raw value. */
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

/* Inferred loading state: the header's box, so the title arriving does not shift the tabs. */
export const HeadSkeleton = styled.div`
  display: flex;
  align-items: flex-start;
  gap: var(--space-stack-tight);
  padding: var(--space-row-y);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

export const SkeletonLines = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;

  > span {
    display: block;
    height: var(--text-meta-line-height);
    width: 120px; /* inferred */
    background: linear-gradient(var(--bg-tint), var(--bg-tint)) no-repeat left center / 100%
      var(--control-xs-height);
    border-radius: var(--radius-mark);
    animation: ${pulse} 1200ms var(--easing-standard) infinite;
  }
  > span + span {
    height: var(--text-heading-lg-line-height);
    width: 60%; /* inferred */
  }

  @media (prefers-reduced-motion: reduce) {
    > span {
      animation: none;
    }
  }
`;
