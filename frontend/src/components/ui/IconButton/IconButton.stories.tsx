import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { IconButton } from ".";
import { ICON_BUTTON_SIZES, ICON_BUTTON_TONES } from "./IconButton.types";

const meta = {
  title: "ui/IconButton",
  component: IconButton,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { icon: "close", "aria-label": "Close" },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = {};
export const Secondary: Story = { args: { tone: "secondary", icon: "filter", "aria-label": "Filter" } };
export const Primary: Story = { args: { tone: "primary", icon: "plus", "aria-label": "New" } };
export const Small: Story = { args: { size: "sm" } };
export const Large: Story = { args: { size: "lg", icon: "bell", "aria-label": "Notifications" } };
export const WithCount: Story = {
  args: { size: "lg", icon: "bell", "aria-label": "Notifications", count: 6 },
};
export const Pressed: Story = { args: { icon: "pin", "aria-label": "Pin", "aria-pressed": true } };
export const Expanded: Story = { args: { icon: "morehoriz", "aria-label": "More", "aria-expanded": true } };
export const Danger: Story = { args: { icon: "trash", "aria-label": "Delete", color: "danger" } };
export const Disabled: Story = { args: { disabled: true } };

export const Matrix: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--space-12)" }}>
      {ICON_BUTTON_TONES.map((tone) => (
        <div key={tone} style={{ display: "flex", gap: "var(--space-8)", alignItems: "center" }}>
          {ICON_BUTTON_SIZES.map((size) => (
            <IconButton key={size} tone={tone} size={size} icon="bell" aria-label={tone + " " + size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
