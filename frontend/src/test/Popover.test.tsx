import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "@/components/ui/Popover";

function setup() {
  return render(
    <Popover
      label="Comment"
      trigger={(p) => <button {...p}>Add a comment</button>}
    >
      <p>Popover body</p>
    </Popover>,
  );
}

describe("Popover", () => {
  it("opens on trigger click and marks the trigger expanded", async () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Add a comment" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog", { name: "Comment" })).not.toBeInTheDocument();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: "Comment" })).toHaveTextContent("Popover body");
  });

  it("closes on Escape and restores focus", async () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Add a comment" });
    await userEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Comment" })).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Comment" })).not.toBeInTheDocument(),
    );
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });
});
