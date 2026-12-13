"use client";

import { useId } from "react";
import * as TextArea from "./TextArea.styles";
import type { TextAreaProps } from "./TextArea.types";

export type { TextAreaProps } from "./TextArea.types";

function TextAreaComponent({ label, hideLabel, invalid, id, disabled, ...rest }: TextAreaProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  return (
    <TextArea.Field>
      <TextArea.Label htmlFor={fieldId} style={hideLabel ? visuallyHidden : undefined}>
        {label}
      </TextArea.Label>
      <TextArea.Box data-invalid={invalid ? "true" : undefined} data-disabled={disabled ? "true" : undefined}>
        <TextArea.Input id={fieldId} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      </TextArea.Box>
    </TextArea.Field>
  );
}

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

export { TextAreaComponent as TextArea };
