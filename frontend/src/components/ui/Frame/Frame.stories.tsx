import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Frame } from ".";

const meta = {
  title: "ui/Frame",
  component: Frame,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, width: 420 }}>
        <Story />
      </div>
    ),
  ],
  args: { children: "Body content sits here, padded by the frame's inset." },
} satisfies Meta<typeof Frame>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Body only (.resource-row without details uses this, at inset="even"). */
export const Plain: Story = {};

export const WithHead: Story = { args: { head: "Head row" } };

/** Loose inset with a keep row, as the email card. */
export const Loose: Story = {
  args: { inset: "loose", head: "Head row", keep: "Keep row: always shown" },
};

/** Foldable, open. Hover and focus the head to see the tint; focus shows no ring. */
export const FoldOpen: Story = {
  args: { inset: "loose", head: "Click to fold", keep: "Keep row", foldable: true },
};

/** Foldable, shut: the chevron turns right and only the keep row shows. */
export const FoldShut: Story = {
  args: { ...FoldOpen.args, defaultOpen: false },
};
