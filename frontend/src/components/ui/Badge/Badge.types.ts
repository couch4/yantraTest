import type { ReactNode } from "react";

export const BADGE_TONES = [
  "neutral",
  "warn",
  "success",
  "danger",
  "muted",
] as const;
export type BadgeTone = (typeof BADGE_TONES)[number];

/** `subtle` fills with the tone tint; `outlined` draws the tone line instead. */
export const BADGE_VARIANTS = ["subtle", "outlined"] as const;
export type BadgeVariant = (typeof BADGE_VARIANTS)[number];

export type BadgeProps = {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  children: ReactNode;
};
