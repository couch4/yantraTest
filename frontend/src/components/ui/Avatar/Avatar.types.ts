import type { IconName } from "../Icon";

export const AVATAR_SIZES = ["xs", "sm", "md", "lg"] as const;
export type AvatarSize = (typeof AVATAR_SIZES)[number];

export const AVATAR_COLORS = ["brand", "purple", "cyan", "info", "orange"] as const;
export type AvatarColor = (typeof AVATAR_COLORS)[number];

export type AvatarProps = {
  size?: AvatarSize;
  color?: AvatarColor;
  /** `outlined` draws a hairline ring on a transparent fill. */
  tone?: "outlined";
  /** Shown when given; otherwise the icon. */
  initials?: string;
  icon?: IconName;
};
