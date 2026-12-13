import type { RefObject } from "react";

export type DrawerResizeHandleProps = {
  /**
   * The element whose `--dw` custom property sizes the drawer. The handle writes
   * it directly while dragging, so the page does not re-render per pointer move,
   * and commits the final width through `onResize`.
   */
  containerRef: RefObject<HTMLElement | null>;
  /** Committed drawer width in px. */
  width: number;
  min: number;
  max: number;
  /** Commit a new width (already clamped). */
  onResize: (width: number) => void;
  /** Double-click: back to the default width. */
  onReset: () => void;
  /** Id of the drawer it resizes. */
  controls: string;
};

export type DrawerWidth = {
  /** The width to render, clamped to the current limits. */
  width: number;
  min: number;
  max: number;
  setWidth: (width: number) => void;
  reset: () => void;
};
