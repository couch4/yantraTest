import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Badge } from ".";
import { BADGE_TONES } from "./Badge.types";

const meta = {
  title: "ui/Badge",
  component: Badge,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16 }}>
        <Story />
      </div>
    ),
  ],
  args: { children: "dispute", tone: "warn", variant: "subtle" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Subtle: Story = {};

export const Outlined: Story = {
  args: { variant: "outlined", tone: "neutral" },
};

/** Every tone, subtle and outlined. */
export const AllTones: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      {(["subtle", "outlined"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 8 }}>
          {BADGE_TONES.map((tone) => (
            <Badge key={tone} tone={tone} variant={variant}>
              {tone}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Long label inside a narrow box: truncates with an ellipsis. */
export const Truncated: Story = {
  args: { children: "a very long status label that overflows" },
  decorators: [
    (Story) => (
      <div style={{ width: 120 }}>
        <Story />
      </div>
    ),
  ],
};
