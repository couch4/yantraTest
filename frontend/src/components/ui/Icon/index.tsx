import { ICON_PATHS } from "./icons";
import type { IconProps } from "./Icon.types";

export type { IconName, IconProps } from "./Icon.types";
export { ICON_PATHS } from "./icons";

/**
 * One glyph from the reference icon set. Mirrors the reference's `icon()` helper:
 * 24x24 viewBox, currentColor stroke, 1.5 stroke width, round caps and joins,
 * decorative unless given an `aria-label`.
 */
export function Icon({ name, size = 16, ...rest }: IconProps) {
  const labelled = rest["aria-label"] !== undefined;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      {...rest}
      // The glyph markup is a static string from icons.ts (copied from the reference).
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] }}
    />
  );
}
