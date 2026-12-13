import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { TextArea } from ".";

const meta = {
  title: "ui/TextArea",
  component: TextArea,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: { label: "Comment", placeholder: "Add a note" },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const Invalid: Story = { args: { invalid: true, defaultValue: "" } };
export const Disabled: Story = { args: { disabled: true } };
