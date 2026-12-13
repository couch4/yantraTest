"use client";

import { useEffect, useRef } from "react";
import * as Checkbox from "./Checkbox.styles";
import type { CheckboxProps } from "./Checkbox.types";

export type { CheckboxProps, CheckboxSize } from "./Checkbox.types";

function CheckboxComponent({ size = "md", indeterminate = false, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  // `indeterminate` has no attribute form; it can only be set on the element.
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <Checkbox.Root
      {...rest}
      ref={ref}
      type="checkbox"
      data-size={size}
      data-mixed={indeterminate ? "true" : undefined}
      aria-checked={indeterminate ? "mixed" : undefined}
    />
  );
}

export { CheckboxComponent as Checkbox };
