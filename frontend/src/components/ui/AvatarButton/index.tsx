"use client";

import { Avatar, type AvatarSize } from "../Avatar";
import { Icon } from "../Icon";
import * as AvatarButton from "./AvatarButton.styles";
import type { AvatarButtonProps, AvatarButtonSize } from "./AvatarButton.types";

export type { AvatarButtonProps, AvatarButtonSize } from "./AvatarButton.types";

/** AVATAR_BUTTON_AVATAR (reference.html, script): the avatar is one step smaller than the button. */
const AVATAR_SIZE: Record<AvatarButtonSize, AvatarSize> = {
  sm: "xs",
  md: "xs",
  lg: "sm",
};

function AvatarButtonComponent({
  avatar,
  size = "md",
  tone,
  type = "button",
  ...rest
}: AvatarButtonProps) {
  return (
    <AvatarButton.Root type={type} data-size={size} data-tone={tone} aria-haspopup="menu" {...rest}>
      <AvatarButton.Chev>
        <Icon name="chevdown" />
      </AvatarButton.Chev>
      <Avatar {...avatar} size={AVATAR_SIZE[size]} />
    </AvatarButton.Root>
  );
}

export { AvatarButtonComponent as AvatarButton };
