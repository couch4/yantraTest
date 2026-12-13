"use client";

import * as ScrollArea from "./ScrollArea.styles";
import type { ScrollAreaProps } from "./ScrollArea.types";

export type { ScrollAreaAxis, ScrollAreaProps } from "./ScrollArea.types";

/**
 * A scroll container that draws the system scrollbar. Native div props (ref,
 * aria-*, tabIndex, style) pass through to the root. Restyle an instance with
 * `--scrollbar-size`, `--scrollbar-thumb` and `--scrollbar-track`.
 */
function ScrollAreaComponent({ axis = "both", ...rest }: ScrollAreaProps) {
  return <ScrollArea.Root data-axis={axis} {...rest} />;
}

export { ScrollAreaComponent as ScrollArea };
