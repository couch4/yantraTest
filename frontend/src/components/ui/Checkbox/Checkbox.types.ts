import type { ComponentPropsWithoutRef } from "react";

export const CHECKBOX_SIZES = ["sm", "md", "lg"] as const;
export type CheckboxSize = (typeof CHECKBOX_SIZES)[number];

/**
 * Native checkbox props pass through to the input. Give it an accessible name
 * (`aria-label` or a wrapping `<label>`). `indeterminate` shows the mixed tick.
 *
 * Usage: `<Checkbox aria-label="Select row" checked={on} onChange={...} />`
 */
export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "size"> & {
  size?: CheckboxSize;
  indeterminate?: boolean;
};
