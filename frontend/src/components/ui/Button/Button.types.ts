import type { ComponentPropsWithRef } from "react";
import type { IconName } from "../Icon";

export const BUTTON_TONES = ["primary", "secondary", "ghost"] as const;
export type ButtonTone = (typeof BUTTON_TONES)[number];

export const BUTTON_COLORS = ["brand", "neutral", "danger"] as const;
export type ButtonColor = (typeof BUTTON_COLORS)[number];

export const BUTTON_SIZES = ["sm", "md", "lg"] as const;
export type ButtonSize = (typeof BUTTON_SIZES)[number];

/** The colour a tone takes when none is given (reference BUTTON_COLOR map). */
export const DEFAULT_COLOR: Record<ButtonTone, ButtonColor> = {
  primary: "brand",
  secondary: "neutral",
  ghost: "neutral",
};

export type ButtonProps = Omit<ComponentPropsWithRef<"button">, "color"> & {
  tone?: ButtonTone;
  color?: ButtonColor;
  size?: ButtonSize;
  /** The surface the button sits on. `inverse` is for dark bars such as the bulk bar. */
  surface?: "inverse";
  /** Leading glyph. */
  icon?: IconName;
  /** Trailing glyph. `chevdown` is drawn as the reference's muted disclosure chevron. */
  trailIcon?: IconName;
  /** Fill the container's width. */
  block?: boolean;
  /** Notification count drawn on the corner. Hidden at 0. */
  count?: number;
};
