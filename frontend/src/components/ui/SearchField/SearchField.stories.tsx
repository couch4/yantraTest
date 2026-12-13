import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { SearchField } from ".";

const meta = {
  title: "ui/SearchField",
  component: SearchField,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { "aria-label": "Search", placeholder: "Search" },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};
export const Small: Story = { args: { size: "sm" } };
/** The top bar's field. Focus it to hide the shortcut; type to show the clear button. */
export const LargeWithShortcut: Story = {
  args: { size: "lg", placeholder: "Search, jump to, or ask Arch", shortcut: "⌘K", hotkey: "k" },
  render: (args) => (
    <div style={{ display: "flex", width: 520 }}>
      <SearchField {...args} fill />
    </div>
  ),
};
export const Filled: Story = { args: { value: "MX_4112", onValueChange: () => {} } };
export const Disabled: Story = { args: { disabled: true } };
