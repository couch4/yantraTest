import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import type { TradeStatus } from "@/lib/schemas";
import { StatusBand } from ".";

const counts: Record<TradeStatus, number> = {
  dispute: 10,
  error: 2,
  submitted: 12,
  confirmed: 8,
  deleted: 1,
};

const meta = {
  title: "components/StatusBand",
  component: StatusBand,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { name: "Trades", counts, selected: [], onToggle: () => {} },
} satisfies Meta<typeof StatusBand>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Rest. Hover and focus a token to see its tint and focus ring. */
export const Default: Story = {};

/** Two statuses pressed (filter applied). */
export const Selected: Story = {
  args: { selected: ["dispute", "error"] },
};

/** Counts not loaded yet: dashes hold the width. */
export const Loading: Story = {
  args: { counts: undefined },
};

/** No trades at all. */
export const Empty: Story = {
  args: {
    counts: { dispute: 0, error: 0, submitted: 0, confirmed: 0, deleted: 0 },
  },
};

/** Click tokens to toggle them. */
export const Interactive: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<TradeStatus[]>([]);
    return (
      <StatusBand
        {...args}
        selected={selected}
        onToggle={(s) =>
          setSelected((cur) =>
            cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s],
          )
        }
      />
    );
  },
};
