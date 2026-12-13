import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { TopBar } from ".";

const meta = {
  title: "components/TopBar",
  component: TopBar,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ background: "var(--bg-sunken)", minHeight: 120 }}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
  args: { assistantOpen: false, onToggleAssistant: () => {} },
  render: (args) => {
    const [open, setOpen] = useState(args.assistantOpen);
    return <TopBar {...args} assistantOpen={open} onToggleAssistant={() => setOpen((o) => !o)} />;
  },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithNotifications: Story = { args: { notificationCount: 6 } };
export const AssistantOpen: Story = { args: { assistantOpen: true } };
