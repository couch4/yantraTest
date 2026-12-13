"use client";

import { useState } from "react";
import { Button } from "../Button";
import { TextArea } from "../TextArea";
import * as CommentBox from "./CommentBox.styles";
import type { CommentBoxProps } from "./CommentBox.types";

export type { CommentBoxProps } from "./CommentBox.types";

function CommentBoxComponent({
  onSubmit,
  max = 1000,
  submitLabel = "Post",
  placeholder,
  label = "Comment",
  showLabel = false,
  busy = false,
}: CommentBoxProps) {
  const [text, setText] = useState("");
  const over = text.length > max;
  const canSubmit = text.trim().length > 0 && !over && !busy;

  const submit = () => {
    const result = onSubmit(text.trim());
    if (result instanceof Promise) {
      result.then(() => setText(""), () => {});
    } else {
      setText("");
    }
  };

  return (
    <CommentBox.Root>
      <TextArea
        label={label}
        hideLabel={!showLabel}
        placeholder={placeholder}
        value={text}
        invalid={over}
        onChange={(e) => setText(e.target.value)}
      />
      <CommentBox.Row>
        <CommentBox.Count data-over={over ? "true" : undefined}>
          {text.length} / {max}
        </CommentBox.Count>
        <Button
          tone="primary"
          size="sm"
          disabled={!canSubmit}
          aria-busy={busy || undefined}
          onClick={submit}
        >
          {submitLabel}
        </Button>
      </CommentBox.Row>
    </CommentBox.Root>
  );
}

export { CommentBoxComponent as CommentBox };
