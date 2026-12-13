import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BulkBar } from "@/components/ui/BulkBar";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";

describe("BulkBar", () => {
  it("renders the count in a region named Selected rows", () => {
    render(
      <BulkBar count={3} onClear={() => {}} />,
    );
    const region = screen.getByRole("region", { name: "Selected rows" });
    expect(region).toHaveTextContent("3 trades selected");
  });

  it("calls an action's handler on click", async () => {
    const onComment = vi.fn();
    render(
      <BulkBar count={2} onClear={() => {}}>
        <Button tone="ghost" onClick={onComment}>
          Add comment
        </Button>
      </BulkBar>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Add comment" }));
    expect(onComment).toHaveBeenCalledTimes(1);
  });

  it("labels Select all with the total and hides it once everything is selected", () => {
    const { rerender } = render(<BulkBar count={2} total={5} onSelectAll={() => {}} onClear={() => {}} />);
    expect(screen.getByRole("button", { name: "Select all · 5" })).toBeInTheDocument();
    rerender(<BulkBar count={5} total={5} onSelectAll={() => {}} onClear={() => {}} />);
    expect(screen.queryByRole("button", { name: /Select all/ })).not.toBeInTheDocument();
  });

  it("renders buttons at the default md size on the inverse surface", () => {
    render(<BulkBar count={1} onClear={() => {}} />);
    const clear = screen.getByRole("button", { name: "Clear" });
    expect(clear).toHaveAttribute("data-size", "md");
    expect(clear).toHaveAttribute("data-surface", "inverse");
  });

  it("Cancel trades shows a Not connected tooltip, linked by aria-describedby", () => {
    render(
      <Tooltip label="Not connected">
        {(describedBy) => (
          <Button tone="primary" color="danger" aria-describedby={describedBy}>
            Cancel trades
          </Button>
        )}
      </Tooltip>,
    );
    expect(screen.getByRole("button", { name: "Cancel trades" })).toHaveAccessibleDescription("Not connected");
  });
});

