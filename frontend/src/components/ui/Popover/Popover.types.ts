import type { ReactNode } from "react";

/** Props the trigger must spread onto its element so the popover can drive it. */
export type PopoverTriggerProps = {
  onClick: () => void;
  "aria-expanded": boolean;
  "aria-haspopup": "dialog";
};

export type PopoverProps = {
  /** Accessible name of the dialog. */
  label: string;
  placement?: "top" | "bottom";
  /** Renders the trigger. Spread the props onto the button. */
  trigger: (props: PopoverTriggerProps) => ReactNode;
  /** Panel content. A function receives `close`, so content can dismiss the panel. */
  children: ReactNode | ((close: () => void) => ReactNode);
};
