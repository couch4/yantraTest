import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InlineAdd } from "@/components/ui/InlineAdd";

describe("InlineAdd", () => {
  it("renders the rest label and icon as a button", async () => {
    const onClick = vi.fn();
    render(<InlineAdd label="Add a comment" onClick={onClick} />);
    const button = screen.getByRole("button", { name: "Add a comment" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.querySelector("svg")).not.toBeNull();

    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders filled text in place of the placeholder", () => {
    render(<InlineAdd label="Add a comment" value="Waiting on confirmation" />);
    const button = screen.getByRole("button", { name: "Waiting on confirmation" });
    expect(button).toHaveAttribute("data-filled");
    expect(button.querySelector("svg")).not.toBeNull();
    expect(screen.queryByText("Add a comment")).not.toBeInTheDocument();
  });
});
