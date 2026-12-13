"use client";

import { Icon } from "../Icon";
import * as InlineAdd from "./InlineAdd.styles";
import type { InlineAddProps } from "./InlineAdd.types";

export type { InlineAddProps } from "./InlineAdd.types";

function InlineAddComponent({
  label,
  value,
  icon = "plus",
  swapIcon = "chatplusin",
  textIcon = "notes",
  ...rest
}: InlineAddProps) {
  if (value) {
    return (
      <InlineAdd.Root type="button" data-filled="" {...rest}>
        <Icon name={textIcon} size={14} />
        <InlineAdd.Text>{value}</InlineAdd.Text>
      </InlineAdd.Root>
    );
  }
  return (
    <InlineAdd.Root type="button" {...rest}>
      <InlineAdd.Glyph data-part="rest">
        <Icon name={icon} size={14} />
        <InlineAdd.Text>{label}</InlineAdd.Text>
      </InlineAdd.Glyph>
      <InlineAdd.Glyph data-part="hover" aria-hidden="true">
        <Icon name={swapIcon} size={14} />
        <InlineAdd.Text>{label}</InlineAdd.Text>
      </InlineAdd.Glyph>
    </InlineAdd.Root>
  );
}

export { InlineAddComponent as InlineAdd };
