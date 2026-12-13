import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Button } from ".";
import { BUTTON_COLORS, BUTTON_SIZES, BUTTON_TONES } from "./Button.types";

const meta = {
  title: "ui/Button",
  component: Button,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { children: "Save as new view" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Secondary: Story = {};
export const Primary: Story = { args: { tone: "primary", children: "Save for me" } };
export const Ghost: Story = { args: { tone: "ghost", children: "Reset" } };
export const WithIcon: Story = {
  args: { tone: "primary", size: "lg", icon: "chatbubbleempty", children: "Ask Arch Agent" },
};
export const WithChevron: Story = { args: { tone: "ghost", trailIcon: "chevdown", children: "Filter Status" } };
export const Pressed: Story = { args: { "aria-pressed": true, children: "Disputed" } };
export const Expanded: Story = {
  args: { tone: "ghost", "aria-expanded": true, trailIcon: "chevdown", children: "Group Status" },
};
export const Disabled: Story = { args: { disabled: true } };
export const DisabledPrimary: Story = { args: { tone: "primary", disabled: true } };
export const WithCount: Story = { args: { count: 6, children: "Inbox" } };

/** Every tone and colour, at every size. Hover, press and Tab through them for the states. */
export const Matrix: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--space-12)" }}>
      {BUTTON_SIZES.map((size) =>
        BUTTON_TONES.map((tone) => (
          <div key={size + tone} style={{ display: "flex", gap: "var(--space-8)", alignItems: "center" }}>
            {BUTTON_COLORS.map((color) => (
              <Button key={color} tone={tone} color={color} size={size}>
                {tone} {color} {size}
              </Button>
            ))}
          </div>
        )),
      )}
    </div>
  ),
};
