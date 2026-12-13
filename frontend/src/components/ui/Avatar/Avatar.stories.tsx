import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Avatar } from ".";
import { AVATAR_COLORS, AVATAR_SIZES } from "./Avatar.types";

const meta = {
  title: "ui/Avatar",
  component: Avatar,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { color: "info", initials: "EV" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};
export const Glyph: Story = { args: { initials: undefined, icon: "user" } };
export const Outlined: Story = { args: { color: undefined, tone: "outlined", initials: undefined, icon: "sparks" } };

export const Matrix: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      {AVATAR_SIZES.map((size) => (
        <div key={size} style={{ display: "flex", gap: "var(--space-8)", alignItems: "center" }}>
          {AVATAR_COLORS.map((color) => (
            <Avatar key={color} size={size} color={color} initials="EV" />
          ))}
        </div>
      ))}
    </div>
  ),
};
