import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { BulkBar } from ".";
import { Button } from "../Button";

const meta = {
  title: "ui/BulkBar",
  component: BulkBar,
  args: {
    count: 3,
    total: 106,
    onSelectAll: () => {},
    onClear: () => {},
    children: (
      <Button tone="ghost" surface="inverse" icon="chatbubbleempty">
        Add comment
      </Button>
    ),
  },
} satisfies Meta<typeof BulkBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Three: Story = {};
export const One: Story = { args: { count: 1 } };
