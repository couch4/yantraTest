import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { CommentBox } from ".";

const meta = {
  title: "ui/CommentBox",
  component: CommentBox,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: { onSubmit: () => {}, placeholder: "Add a comment" },
} satisfies Meta<typeof CommentBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Short: Story = { args: { max: 20 } };

/** The drawer's Activity box: visible label, as the reference's .comment-box. */
export const Labelled: Story = {
  args: {
    label: "Add a comment",
    showLabel: true,
    submitLabel: "Submit",
    max: 500,
    placeholder: "Write a comment on this trade",
  },
};

/** A save in flight: submit stays disabled. */
export const Busy: Story = { args: { ...Labelled.args, busy: true } };
