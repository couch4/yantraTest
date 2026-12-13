import { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "@/components/ui/Checkbox";

function Controlled({ onChange }: { onChange?: (checked: boolean) => void }) {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      aria-label="Select row"
      checked={checked}
      onChange={(e) => {
        setChecked(e.target.checked);
        onChange?.(e.target.checked);
      }}
    />
  );
}

describe("Checkbox", () => {
  it("reflects checked state and toggles on click", async () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Select row" });
    expect(box).not.toBeChecked();

    await userEvent.click(box);
    expect(box).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(true);

    await userEvent.click(box);
    expect(box).not.toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(false);
  });

  it("does not toggle when disabled", async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="Select row" disabled onChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Select row" });
    expect(box).toBeDisabled();

    await userEvent.click(box);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("sets indeterminate on the input and aria-checked mixed", () => {
    render(<Checkbox aria-label="Select group" indeterminate />);
    const box = screen.getByRole("checkbox", { name: "Select group" });
    expect(box).toHaveProperty("indeterminate", true);
    expect(box).toHaveAttribute("aria-checked", "mixed");
  });
});
