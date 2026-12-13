import type { ComponentPropsWithRef } from "react";

export const SCROLL_AREA_AXES = ["both", "x", "y"] as const;
export type ScrollAreaAxis = (typeof SCROLL_AREA_AXES)[number];

/**
 * <ScrollArea axis="both">…</ScrollArea>
 *
 * Style a consumer's bar without touching the primitive by setting its custom
 * properties on the root (or from a `styled(ScrollArea)` wrapper):
 * `--scrollbar-size`, `--scrollbar-thumb`, `--scrollbar-track`.
 */
export type ScrollAreaProps = ComponentPropsWithRef<"div"> & {
  /** Which axes scroll. The other axis is clipped. Default `both`. */
  axis?: ScrollAreaAxis;
};
