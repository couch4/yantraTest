import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { EmptyState } from ".";

const meta = {
  title: "ui/EmptyState",
  component: EmptyState,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    title: "No trades match this filter",
    description: "Remove a status filter to see more trades.",
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Small: Story = { args: { size: "sm" } };

export const TitleOnly: Story = { args: { description: undefined } };

/** The trades page's load failure. */
export const Error: Story = {
  args: {
    title: "Failed to load trades",
    description: "Check the API is running on http://localhost:8000.",
  },
};

/** The event log's empty line: small, start-aligned, text only. */
export const InlineStart: Story = {
  args: { title: undefined, description: "No events yet.", size: "sm", align: "start" },
};
