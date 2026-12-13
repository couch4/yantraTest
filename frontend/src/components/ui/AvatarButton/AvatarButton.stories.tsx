import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { AvatarButton } from ".";

const meta = {
  title: "ui/AvatarButton",
  component: AvatarButton,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { "aria-label": "Account", size: "lg", avatar: { color: "info", initials: "EV" } },
} satisfies Meta<typeof AvatarButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const Medium: Story = { args: { size: "md" } };
export const Small: Story = { args: { size: "sm" } };
export const Secondary: Story = { args: { tone: "secondary" } };
export const Expanded: Story = { args: { "aria-expanded": true } };
export const Disabled: Story = { args: { disabled: true } };
