"use client";

import { Icon } from "../Icon";
import { Count } from "../shared/Count.styles";
import * as Button from "./Button.styles";
import { DEFAULT_COLOR, type ButtonProps } from "./Button.types";

export type {
  ButtonColor,
  ButtonProps,
  ButtonSize,
  ButtonTone,
} from "./Button.types";

function ButtonComponent({
  tone = "secondary",
  color,
  size = "md",
  surface,
  icon,
  trailIcon,
  block,
  count,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <Button.Root
      type={type}
      data-tone={tone}
      data-color={color ?? DEFAULT_COLOR[tone]}
      data-size={size}
      data-surface={surface}
      data-block={block ? "" : undefined}
      data-count={count === undefined ? undefined : count}
      {...rest}
    >
      {icon ? <Icon name={icon} /> : null}
      {children}
      {trailIcon === "chevdown" ? (
        <Button.Chev>
          <Icon name="chevdown" />
        </Button.Chev>
      ) : trailIcon ? (
        <Icon name={trailIcon} />
      ) : null}
      {count ? <Count>{count > 99 ? "99+" : count}</Count> : null}
    </Button.Root>
  );
}

export { ButtonComponent as Button };
