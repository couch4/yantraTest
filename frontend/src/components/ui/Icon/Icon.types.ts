import type { SVGProps } from "react";
import type { ICON_PATHS } from "./icons";

export type IconName = keyof typeof ICON_PATHS;

export type IconProps = Omit<SVGProps<SVGSVGElement>, "name" | "children"> & {
  name: IconName;
  /** Width and height attribute, in px. Containers (button, input) override it in CSS. */
  size?: number;
};
