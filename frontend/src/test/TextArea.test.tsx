import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TextArea } from "@/components/ui/TextArea";

describe("TextArea", () => {
  it("associates the label with the textarea", () => {
    render(<TextArea label="Comment" />);
    expect(screen.getByRole("textbox", { name: "Comment" }).tagName).toBe("TEXTAREA");
  });
});
