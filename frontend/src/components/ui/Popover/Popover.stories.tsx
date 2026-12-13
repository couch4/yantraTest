import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Popover } from ".";

const meta = {
  title: "ui/Popover",
  component: Popover,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 96 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Comment",
    trigger: (p) => <button {...p}>Add a comment</button>,
    children: <p>Popover body</p>,
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelector("button")?.click();
  },
};
