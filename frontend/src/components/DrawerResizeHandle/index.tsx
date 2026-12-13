"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import * as DrawerResizeHandle from "./DrawerResizeHandle.styles";
import type { DrawerResizeHandleProps, DrawerWidth } from "./DrawerResizeHandle.types";

export type { DrawerResizeHandleProps, DrawerWidth } from "./DrawerResizeHandle.types";

/*
 * Limits from the reference's drawer script: DW_MIN=300, DW_REST=450 (the width
 * the drawer opens at), DW_CAP_FRAC=.75 of the window, DW_MAX=560 (used here only
 * before the window is known, on the server), and a 20px arrow-key step.
 */
export const DRAWER_MIN = 300;
export const DRAWER_REST = 450;
export const DRAWER_CAP_FRACTION = 0.75;
const DRAWER_MAX_FALLBACK = 560;
const KEY_STEP = 20;

const clampTo = (w: number, min: number, max: number) => Math.max(min, Math.min(max, Math.round(w)));

/**
 * The drawer's width: the one the user chose (kept while the trades screen is
 * mounted, as the reference keeps it for the session), else the rest width,
 * clamped to 300px … 75% of the window. Re-clamps when the window resizes.
 */
export function useDrawerWidth(): DrawerWidth {
  const [chosen, setChosen] = useState<number | null>(null);
  const [max, setMax] = useState(DRAWER_MAX_FALLBACK);

  useEffect(() => {
    const sync = () =>
      setMax(Math.max(DRAWER_MIN, Math.round(window.innerWidth * DRAWER_CAP_FRACTION)));
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const setWidth = useCallback((w: number) => setChosen(w), []);
  const reset = useCallback(() => setChosen(null), []);

  return {
    width: clampTo(chosen ?? DRAWER_REST, DRAWER_MIN, max),
    min: DRAWER_MIN,
    max,
    setWidth,
    reset,
  };
}

type Drag = { x: number; start: number; current: number; pointerId: number };

/**
 * The splitter between the trades list and the drawer (the reference's .dwgrab).
 * Drag to resize, double-click to reset, arrow keys to step by 20px. A drag that
 * is cancelled (Escape, pointercancel, lost capture) puts the width back.
 */
function DrawerResizeHandleComponent({
  containerRef,
  width,
  min,
  max,
  onResize,
  onReset,
  controls,
}: DrawerResizeHandleProps) {
  const handleRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [dragging, setDragging] = useState(false);

  const clamp = (w: number) => clampTo(w, min, max);

  /* Writes the width straight to the container and the handle's value, outside React. */
  const paint = (w: number) => {
    containerRef.current?.style.setProperty("--dw", `${w}px`);
    handleRef.current?.setAttribute("aria-valuenow", String(w));
  };

  const finish = (commit: number | null) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const handle = handleRef.current;
    if (handle?.hasPointerCapture?.(d.pointerId)) handle.releasePointerCapture(d.pointerId);
    handle?.removeAttribute("data-limit");
    containerRef.current?.removeAttribute("data-resizing");
    setDragging(false);
    const w = commit ?? d.start;
    paint(w);
    onResize(w);
  };

  // Escape aborts a drag. Capture phase, and defaultPrevented, so the
  // workspace's Escape-closes-the-drawer handler leaves it alone.
  useEffect(() => {
    if (!dragging) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      finish(null);
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  });

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    drag.current = { x: e.clientX, start: width, current: width, pointerId: e.pointerId };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    containerRef.current?.setAttribute("data-resizing", "");
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    // The drawer is on the right, so moving left widens it.
    const w = clamp(d.start + (d.x - e.clientX));
    d.current = w;
    paint(w);
    handleRef.current?.toggleAttribute("data-limit", w <= min || w >= max);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const w = clamp(width + (e.key === "ArrowLeft" ? KEY_STEP : -KEY_STEP));
    // The reference cuts the transition for a key step (cutLayout), so the edge doesn't lag.
    const container = containerRef.current;
    container?.setAttribute("data-resizing", "");
    paint(w);
    onResize(w);
    requestAnimationFrame(() => requestAnimationFrame(() => container?.removeAttribute("data-resizing")));
  };

  return (
    <DrawerResizeHandle.Root
      ref={handleRef}
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize detail panel"
      aria-controls={controls}
      aria-valuenow={width}
      aria-valuemin={min}
      aria-valuemax={max}
      title="Drag to resize · double-click to reset"
      tabIndex={0}
      data-dragging={dragging ? "" : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => finish(drag.current?.current ?? null)}
      onPointerCancel={() => finish(null)}
      onLostPointerCapture={() => finish(null)}
      onDoubleClick={onReset}
      onKeyDown={onKeyDown}
    />
  );
}

export { DrawerResizeHandleComponent as DrawerResizeHandle };
