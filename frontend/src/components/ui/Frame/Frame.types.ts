import type { ReactNode } from "react";

export const FRAME_INSETS = ["default", "loose", "even"] as const;
export type FrameInset = (typeof FRAME_INSETS)[number];

export type FrameProps = {
  /** Head row. With `foldable`, the whole head is the fold's trigger button. */
  head?: ReactNode;
  /** Shown under the head whether the fold is open or shut (.frame-keep). */
  keep?: ReactNode;
  /** The body. Hidden when the fold is shut. */
  children?: ReactNode;
  /** Padding scale: default (row-y), loose (16) or even (row-y on every part). */
  inset?: FrameInset;
  /** Makes the head a disclosure button that shows and hides the body. Needs `head`. */
  foldable?: boolean;
  /** Controlled open state of the fold. */
  open?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Passed to the root, for a consumer's role in the reference (`resource-row`, `message-card-email`). */
  "data-kind"?: string;
  "aria-label"?: string;
};
