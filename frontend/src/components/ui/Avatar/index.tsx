"use client";

import { Icon } from "../Icon";
import * as Avatar from "./Avatar.styles";
import type { AvatarProps } from "./Avatar.types";

export type { AvatarColor, AvatarProps, AvatarSize } from "./Avatar.types";

function AvatarComponent({ size = "md", color, tone, initials, icon }: AvatarProps) {
  return (
    <Avatar.Root data-size={size} data-color={color} data-tone={tone} aria-hidden="true">
      {initials ? (
        <Avatar.Initials>{initials}</Avatar.Initials>
      ) : icon ? (
        <Icon name={icon} />
      ) : null}
    </Avatar.Root>
  );
}

export { AvatarComponent as Avatar };
