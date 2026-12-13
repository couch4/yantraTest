import type { ComponentPropsWithRef } from "react";

export type KeycapProps = Omit<ComponentPropsWithRef<"kbd">, "size"> & {
  size?: "md" | "sm";
};
