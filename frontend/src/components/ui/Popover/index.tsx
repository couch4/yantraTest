"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import * as Popover from "./Popover.styles";
import type { PopoverProps } from "./Popover.types";

export type { PopoverProps, PopoverTriggerProps } from "./Popover.types";

/**
 * A panel anchored to its trigger. Escape and an outside press close it, and
 * Escape returns focus to the trigger. The trigger is rendered by the caller so
 * it stays whatever element the design calls for. The panel is portaled to the
 * body so it is never clipped by a scrolling ancestor.
 */
function PopoverComponent({ label, trigger, children, placement = "bottom" }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const [focusOnClose, setFocusOnClose] = useState(false);
  const close = (restoreFocus: boolean) => {
    setOpen(false);
    setFocusOnClose(restoreFocus);
  };

  useEffect(() => {
    if (open || !focusOnClose) return;
    anchorRef.current
      ?.querySelector<HTMLElement>('[aria-haspopup="dialog"]')
      ?.focus();
  }, [open, focusOnClose]);

  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const r = anchorRef.current?.getBoundingClientRect();
      if (!r) {
        close(false);
        return;
      }
      const w = panelRef.current?.offsetWidth ?? 300;
      const x = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
      const y = placement === "top" ? r.top : r.bottom;
      setPos((p) => (p && p.x === x && p.y === y ? p : { x, y }));
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, placement]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPress = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!anchorRef.current?.contains(t) && !panelRef.current?.contains(t)) {
        close(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  const panel = open ? (
    <Popover.Panel
      ref={panelRef}
      $placement={placement}
      role="dialog"
      aria-label={label}
      id={id}
      style={pos ? { left: pos.x, top: pos.y } : { visibility: "hidden" }}
    >
      {typeof children === "function" ? children(() => close(true)) : children}
    </Popover.Panel>
  ) : null;

  return (
    <Popover.Anchor ref={anchorRef}>
      {trigger({
        onClick: () => {
          setOpen((v) => !v);
          setFocusOnClose(false);
        },
        "aria-expanded": open,
        "aria-haspopup": "dialog",
      })}
      {typeof document === "undefined" ? null : createPortal(panel, document.body)}
    </Popover.Anchor>
  );
}

export { PopoverComponent as Popover };
