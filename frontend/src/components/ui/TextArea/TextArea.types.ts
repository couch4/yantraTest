import type { ComponentPropsWithoutRef } from "react";

export type TextAreaProps = Omit<ComponentPropsWithoutRef<"textarea">, "children"> & {
  /** Accessible name. Shown above the field unless `hideLabel` is set. */
  label: string;
  hideLabel?: boolean;
  /** Marks the field invalid (danger border). */
  invalid?: boolean;
};
