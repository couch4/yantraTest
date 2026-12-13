import type { ComponentPropsWithRef } from "react";
import type { AvatarProps } from "../Avatar";

export const AVATAR_BUTTON_SIZES = ["sm", "md", "lg"] as const;
export type AvatarButtonSize = (typeof AVATAR_BUTTON_SIZES)[number];

export type AvatarButtonProps = Omit<ComponentPropsWithRef<"button">, "children" | "color"> & {
  /** Required: the button's accessible name, e.g. "Account". */
  "aria-label": string;
  size?: AvatarButtonSize;
  tone?: "secondary";
  avatar: Omit<AvatarProps, "size">;
};
