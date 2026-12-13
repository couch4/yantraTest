"use client";

import { useId, useState } from "react";
import { Icon } from "../Icon";
import * as Frame from "./Frame.styles";
import type { FrameProps } from "./Frame.types";

export type { FrameInset, FrameProps } from "./Frame.types";

/**
 * The reference's .frame: a bordered box with an optional head, keep row and
 * body. With `foldable`, the head is a disclosure button (aria-expanded,
 * aria-controls) and the body folds away; the keep row stays visible.
 */
function FrameComponent({
  head,
  keep,
  children,
  inset = "default",
  foldable = false,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  "data-kind": kind,
  "aria-label": ariaLabel,
}: FrameProps) {
  const bodyId = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const fold = foldable && head !== undefined;

  const toggle = () => {
    const next = !open;
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  const body =
    children !== undefined && children !== null ? <Frame.Body>{children}</Frame.Body> : null;

  return (
    <Frame.Root
      data-inset={inset === "default" ? undefined : inset}
      data-head={head !== undefined ? "" : undefined}
      data-kind={kind}
      aria-label={ariaLabel}
    >
      {head !== undefined ? (
        <Frame.HeadRow>
          {fold ? (
            <Frame.FoldTrigger
              type="button"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={toggle}
            >
              <Frame.HeadLabel>{head}</Frame.HeadLabel>
              <Frame.Chevron>
                <Icon name="chevdown" />
              </Frame.Chevron>
            </Frame.FoldTrigger>
          ) : (
            <Frame.Head>{head}</Frame.Head>
          )}
        </Frame.HeadRow>
      ) : null}
      {keep ? <Frame.Keep>{keep}</Frame.Keep> : null}
      {fold ? (
        <Frame.FoldBody id={bodyId} data-shut={open ? undefined : ""}>
          <Frame.FoldInner>{body}</Frame.FoldInner>
        </Frame.FoldBody>
      ) : (
        body
      )}
    </Frame.Root>
  );
}

export { FrameComponent as Frame };
