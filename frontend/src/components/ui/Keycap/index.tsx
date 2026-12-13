"use client";

import * as Keycap from "./Keycap.styles";
import type { KeycapProps } from "./Keycap.types";

export type { KeycapProps } from "./Keycap.types";

function KeycapComponent({ size = "md", ...rest }: KeycapProps) {
  return <Keycap.Root data-size={size} {...rest} />;
}

export { KeycapComponent as Keycap };
