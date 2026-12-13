import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { ScrollArea } from "@/components/ui/ScrollArea";
import { ruleFor } from "./helpers";

describe("ScrollArea", () => {
  it("draws the reference track and thumb through its custom properties", () => {
    render(<ScrollArea data-testid="sa" />);
    const el = screen.getByTestId("sa");

    expect(ruleFor(el, "::-webkit-scrollbar-track")).toContain("background:var(--scrollbar-track)");
    expect(ruleFor(el, "::-webkit-scrollbar-corner")).toContain("background:var(--scrollbar-track)");
    expect(ruleFor(el, "::-webkit-scrollbar")).toMatch(/width:var\(--scrollbar-size\)/);
    const thumb = ruleFor(el, "::-webkit-scrollbar-thumb");
    expect(thumb).toContain("background:var(--scrollbar-thumb)");
    expect(thumb).toContain("border-radius:var(--radius-mark)");
    expect(thumb).toContain("border:var(--border-width-rule) solid var(--scrollbar-track)");
  });

  it("limits scrollbar-color to browsers without WebKit scrollbar support", () => {
    render(<ScrollArea data-testid="sa" />);
    const el = screen.getByTestId("sa");
    const rules = Array.from(document.styleSheets).flatMap((sheet) => Array.from(sheet.cssRules));
    const fallback = rules.find(
      (rule): rule is CSSSupportsRule =>
        "conditionText" in rule && rule.conditionText === "not selector(::-webkit-scrollbar)",
    );
    const root = Array.from(fallback?.cssRules ?? []).find(
      (rule): rule is CSSStyleRule =>
        "selectorText" in rule &&
        Array.from(el.classList).some((name) => rule.selectorText === `.${name}`),
    );

    expect(root?.style.getPropertyValue("scrollbar-color")).toBe(
      "var(--scrollbar-thumb) var(--scrollbar-track)",
    );
    const unconditional = rules.filter(
      (rule): rule is CSSStyleRule =>
        "selectorText" in rule &&
        Array.from(el.classList).some((name) => rule.selectorText === `.${name}`),
    );
    expect(unconditional.every((rule) => !rule.style.getPropertyValue("scrollbar-color"))).toBe(true);
  });

  it("marks its axis and passes native props and ref to the root", () => {
    const ref = createRef<HTMLDivElement>();
    render(<ScrollArea ref={ref} axis="y" aria-label="Rows" tabIndex={0} />);
    const el = screen.getByLabelText("Rows");

    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("data-axis", "y");
    expect(el).toHaveAttribute("tabindex", "0");
  });
});
