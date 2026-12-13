import type { ComponentPropsWithRef } from "react";
import type { IconName } from "../Icon";

export const ICON_BUTTON_TONES = ["ghost", "secondary", "primary"] as const;
export type IconButtonTone = (typeof ICON_BUTTON_TONES)[number];

export const ICON_BUTTON_COLORS = ["neutral", "brand", "success", "danger"] as const;
export type IconButtonColor = (typeof ICON_BUTTON_COLORS)[number];

export const ICON_BUTTON_SIZES = ["sm", "md", "lg"] as const;
export type IconButtonSize = (typeof ICON_BUTTON_SIZES)[number];

export type IconButtonProps = Omit<ComponentPropsWithRef<"button">, "color" | "children"> & {
  icon: IconName;
  /** Required: an icon button has no visible text. */
  "aria-label": string;
  tone?: IconButtonTone;
  color?: IconButtonColor;
  size?: IconButtonSize;
  /** Notification count drawn on the corner. Hidden at 0. */
  count?: number;
};
