import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmailsPanel } from "@/components/EmailsPanel";
import type { Email } from "@/lib/schemas";

const email: Email = {
  id: 1,
  from_name: "Desmond Hume",
  from_address: "d.hume@ops.example",
  to: [{ name: "Frank Lapidus" }],
  cc: [],
  subject: "RE: Discrepancy",
  body: "Hi,\n\nFollowing up on the unmatched trade.",
  sent_at: "2024-10-28T14:24:00Z",
};

describe("EmailsPanel", () => {
  it("shows each email open, and folds it down to its trigger", async () => {
    render(<EmailsPanel emails={[email]} />);
    const trigger = screen.getByRole("button", { name: /desmond hume/i });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Frank Lapidus")).toBeVisible();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    // Subject, recipients and body all fold away with the body.
    expect(screen.getByText("RE: Discrepancy")).not.toBeVisible();
    expect(screen.getByText("Frank Lapidus")).not.toBeVisible();
  });

  it("shows the empty state with a zero count", () => {
    render(<EmailsPanel emails={[]} />);
    expect(screen.getByRole("heading", { name: "Emails · 0" })).toBeInTheDocument();
    expect(screen.getByText("No emails on this trade")).toBeInTheDocument();
  });
});
