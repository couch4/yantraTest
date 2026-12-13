import type { ComponentPropsWithRef } from "react";

export const SEARCH_FIELD_SIZES = ["sm", "md", "lg"] as const;
export type SearchFieldSize = (typeof SEARCH_FIELD_SIZES)[number];

export type SearchFieldProps = Omit<
  ComponentPropsWithRef<"input">,
  "size" | "value" | "defaultValue" | "onChange" | "type"
> & {
  /** Required: the field has a placeholder, not a label. */
  "aria-label": string;
  size?: SearchFieldSize;
  /** Controlled value. Leave out to let the field keep its own. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Takes the width of its container instead of 240px. */
  fill?: boolean;
  /** Hint drawn on the right while the field is idle and empty, e.g. "⌘K". */
  shortcut?: string;
  /** With `shortcut`: the key that, with ⌘ or Ctrl held, focuses the field. */
  hotkey?: string;
};
