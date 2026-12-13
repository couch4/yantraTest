import { describe, it, expect } from "vitest";
import { useRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DrawerResizeHandle, useDrawerWidth } from "@/components/DrawerResizeHandle";

function Harness() {
  const ref = useRef<HTMLDivElement>(null);
  const dw = useDrawerWidth();
  return (
    <div ref={ref} data-testid="grid">
      <DrawerResizeHandle
        containerRef={ref}
        width={dw.width}
        min={dw.min}
        max={dw.max}
        onResize={dw.setWidth}
        onReset={dw.reset}
        controls="drawer"
      />
    </div>
  );
}

const handle = () => screen.getByRole("separator", { name: "Resize detail panel" });

describe("DrawerResizeHandle", () => {
  it("opens at the rest width and steps 20px with the arrow keys", async () => {
    window.innerWidth = 1600;
    render(<Harness />);
    expect(handle()).toHaveAttribute("aria-valuenow", "450");

    handle().focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(handle()).toHaveAttribute("aria-valuenow", "470");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(handle()).toHaveAttribute("aria-valuenow", "430");
  });

  it("clamps at the minimum and resets on double-click", async () => {
    window.innerWidth = 1600;
    render(<Harness />);
    handle().focus();
    for (let i = 0; i < 10; i++) await userEvent.keyboard("{ArrowRight}");
    expect(handle()).toHaveAttribute("aria-valuenow", "300");

    await userEvent.dblClick(handle());
    expect(handle()).toHaveAttribute("aria-valuenow", "450");
  });

  it("caps the width at 75% of the window", () => {
    window.innerWidth = 500;
    fireEvent(window, new Event("resize"));
    render(<Harness />);
    // 75% of 500 is 375, under the 450 rest width.
    expect(handle()).toHaveAttribute("aria-valuemax", "375");
    expect(handle()).toHaveAttribute("aria-valuenow", "375");
  });
});
