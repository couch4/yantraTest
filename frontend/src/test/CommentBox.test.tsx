import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommentBox } from "@/components/ui/CommentBox";

describe("CommentBox", () => {
  it("shows the length over the max as the user types", async () => {
    render(<CommentBox onSubmit={vi.fn()} />);
    const box = screen.getByRole("textbox", { name: "Comment" });
    expect(screen.getByText("0 / 1000")).toBeInTheDocument();

    await userEvent.click(box);
    await userEvent.paste("a".repeat(1001));
    expect(screen.getByText("1001 / 1000")).toHaveAttribute("data-over", "true");
  });

  it("enables submit only for non-blank text", async () => {
    const onSubmit = vi.fn();
    render(<CommentBox onSubmit={onSubmit} />);
    const submit = screen.getByRole("button", { name: "Post" });
    const box = screen.getByRole("textbox", { name: "Comment" });
    expect(submit).toBeDisabled();

    await userEvent.type(box, "   ");
    expect(submit).toBeDisabled();

    await userEvent.type(box, "Waiting on the counterparty");
    expect(submit).toBeEnabled();

    await userEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledWith("Waiting on the counterparty");
  });
});
