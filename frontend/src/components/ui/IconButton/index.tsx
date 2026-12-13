"use client";

import { Icon } from "../Icon";
import { Count } from "../shared/Count.styles";
import * as IconButton from "./IconButton.styles";
import type { IconButtonProps } from "./IconButton.types";

export type {
  IconButtonColor,
  IconButtonProps,
  IconButtonSize,
  IconButtonTone,
} from "./IconButton.types";

function IconButtonComponent({
  icon,
  tone = "ghost",
  color,
  size = "md",
  count,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <IconButton.Root
      type={type}
      data-tone={tone}
      data-color={color}
      data-size={size}
      data-count={count === undefined ? undefined : count}
      {...rest}
    >
      <Icon name={icon} />
      {count ? <Count>{count > 99 ? "99+" : count}</Count> : null}
    </IconButton.Root>
  );
}

export { IconButtonComponent as IconButton };
