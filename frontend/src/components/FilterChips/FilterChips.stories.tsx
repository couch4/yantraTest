import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { FilterChips } from ".";

const meta = {
  title: "components/FilterChips",
  component: FilterChips,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    statuses: ["dispute", "error"],
    onRemoveStatus: () => {},
    onClear: () => {},
  },
} satisfies Meta<typeof FilterChips>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Two statuses. Hover and focus the × and Clear to see their states. */
export const TwoStatuses: Story = {};

export const OneStatus: Story = { args: { statuses: ["submitted"] } };

/** Every status: the chip grows, and the row wraps at narrow widths. */
export const AllStatuses: Story = {
  args: { statuses: ["dispute", "error", "submitted", "confirmed", "deleted"] },
};

/** No filter: renders nothing. */
export const Empty: Story = { args: { statuses: [] } };
