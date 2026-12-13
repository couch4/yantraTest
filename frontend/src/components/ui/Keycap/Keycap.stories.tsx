import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Keycap } from ".";

const meta = {
  title: "ui/Keycap",
  component: Keycap,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { children: "⌘K" },
} satisfies Meta<typeof Keycap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};
export const Small: Story = { args: { size: "sm" } };
