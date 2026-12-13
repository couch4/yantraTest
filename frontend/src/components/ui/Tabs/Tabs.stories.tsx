import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Tabs } from ".";

const items = [
  { id: "overview", label: "Overview" },
  { id: "emails", label: "Emails" },
  { id: "notes", label: "Notes" },
];

const meta = {
  title: "ui/Tabs",
  component: Tabs,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { items, value: "overview", onChange: () => {}, idPrefix: "story", "aria-label": "Sections" },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Tabs {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click, or focus a tab and use the arrow keys, Home and End. */
export const Plain: Story = {};
export const Bar: Story = { args: { kind: "bar" } };
export const BarFlush: Story = { args: { kind: "bar", edge: "flush" } };
export const WithDisabled: Story = {
  args: { items: [...items, { id: "activity", label: "Activity", disabled: true }] },
};
