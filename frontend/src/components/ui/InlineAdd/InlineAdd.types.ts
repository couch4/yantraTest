import type { ComponentPropsWithoutRef } from "react";
import type { IconName } from "../Icon";

export type InlineAddProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  /** Tertiary placeholder shown when there is no value. */
  label: string;
  /** Filled text shown in place of the placeholder. */
  value?: string;
  /** Glyph shown at rest beside the placeholder. */
  icon?: IconName;
  /** Glyph that replaces `icon` on hover and focus. */
  swapIcon?: IconName;
  /** Glyph shown beside filled text. */
  textIcon?: IconName;
};
