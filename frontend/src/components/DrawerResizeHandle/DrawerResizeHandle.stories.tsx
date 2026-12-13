import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useRef, type CSSProperties } from "react";
import "@/lib/ds/tokens.css";
import { DrawerResizeHandle, useDrawerWidth } from ".";

/** A list and a drawer in a grid, as TradesWorkspace lays them out. */
function Demo({ open = true }: { open?: boolean }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const dw = useDrawerWidth();
  return (
    <div
      ref={gridRef}
      data-theme="light"
      data-drawer={open ? "open" : "closed"}
      style={
        {
          "--dw": `${dw.width}px`,
          position: "relative",
          display: "grid",
          gridTemplateColumns: `minmax(0, 1fr) ${open ? "var(--dw)" : "0px"}`,
          height: 360,
          overflow: "clip",
          background: "var(--bg-default)",
        } as CSSProperties
      }
    >
      <div style={{ padding: 16, color: "var(--fg-secondary)" }}>
        Trades list. Drag the drawer&apos;s left edge, double-click it to reset, or focus it and use
        ← →. Width: {dw.width}px ({dw.min}–{dw.max}).
      </div>
      <DrawerResizeHandle
        containerRef={gridRef}
        width={dw.width}
        min={dw.min}
        max={dw.max}
        onResize={dw.setWidth}
        onReset={dw.reset}
        controls="demo-drawer"
      />
      <aside
        id="demo-drawer"
        style={{
          width: "var(--dw)",
          borderInlineStart: "var(--border-width-hairline) solid var(--border-divider)",
          padding: 16,
        }}
      >
        Drawer
      </aside>
    </div>
  );
}

const meta = {
  title: "components/DrawerResizeHandle",
  component: Demo,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover the edge: the brand line appears after a short delay. Drag to a limit: it turns amber. */
export const Open: Story = {};

/** Closed: the handle parks off the edge and is hidden. */
export const Closed: Story = { args: { open: false } };
