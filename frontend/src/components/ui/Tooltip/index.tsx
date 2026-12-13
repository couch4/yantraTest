"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import * as Tooltip from "./Tooltip.styles";

export type TooltipBlock = {
  /** Bold lead line, e.g. the action. */
  heading: string;
  /** Regular-weight text following the heading. */
  text?: string;
  /** Dimmed line under the block, e.g. the rationale. */
  note?: string;
};

export type TooltipProps = {
  /** Plain-text summary, also used when `blocks` is omitted. */
  label: string;
  /** Rich body: one or more heading/text/note blocks (.tipb in the reference). */
  blocks?: TooltipBlock[];
  /** The trigger. It receives `aria-describedby` pointing at the tooltip. */
  children: (describedBy: string) => ReactNode;
};

function TooltipComponent({ label, blocks, children }: TooltipProps) {
  const id = useId();
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const show = () => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) setPos({ x: rect.left + rect.width / 2, y: rect.top });
  };
  const hide = () => setPos(null);

  const bubble = (
    <Tooltip.Bubble
      role="tooltip"
      id={id}
      hidden={!pos}
      style={pos ? { left: pos.x, top: pos.y } : undefined}
    >
      {blocks
        ? blocks.map((b, i) => (
            <Tooltip.TipBlock key={i}>
              <b>{b.heading}</b>
              {b.text ? ` ${b.text}` : null}
              {b.note ? <i>{b.note}</i> : null}
            </Tooltip.TipBlock>
          ))
        : label}
    </Tooltip.Bubble>
  );

  return (
    <Tooltip.Wrap
      ref={wrapRef}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children(id)}
      {typeof document === "undefined" ? null : createPortal(bubble, document.body)}
    </Tooltip.Wrap>
  );
}

export { TooltipComponent as Tooltip };
