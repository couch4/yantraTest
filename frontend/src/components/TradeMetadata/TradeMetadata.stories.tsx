import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import type { TradeDetail } from "@/lib/schemas";
import { TradeMetadata, TradeDetails } from ".";

const base: TradeDetail = {
  id: "3f1c2a8e-6d4b-4e7a-9b1f-2c5d8e9a0b1c",
  trade_id: "TRD-2024-000418",
  counterparty_name: "Northbridge Capital LLP",
  status: "submitted",
  currency_code: "USD",
  notional_amount: 25000000,
  trade_date: "2024-03-14",
  maturity_date: "2029-03-14",
  product_type: "Interest rate swap",
  has_notes: false,
  emails: [],
  notes: [],
};

const meta = {
  title: "components/TradeMetadata",
  component: TradeMetadata,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
  args: { trade: base },
} satisfies Meta<typeof TradeMetadata>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Submitted: Story = {};

/** Details table alone: the leading check-glyph column on the agreeing rows. */
export const DetailsTable: Story = {
  render: (args) => <TradeDetails trade={args.trade} />,
};

export const Confirmed: Story = {
  args: { trade: { ...base, status: "confirmed" } },
};

export const Dispute: Story = {
  args: { trade: { ...base, status: "dispute" } },
};

export const Error: Story = {
  args: { trade: { ...base, status: "error" } },
};

export const Deleted: Story = {
  args: { trade: { ...base, status: "deleted" } },
};

/** Empty: no maturity date, so the value falls back to "—". */
export const NoMaturity: Story = {
  args: { trade: { ...base, maturity_date: null } },
};

/** Long id and counterparty: checks wrapping and the badge staying top-aligned. */
export const LongContent: Story = {
  args: {
    trade: {
      ...base,
      trade_id: "TRD-2024-000418-AMEND-03-NOVATION-7F3A9C2E",
      counterparty_name:
        "Northbridge Capital Markets International Holdings Limited Liability Partnership",
    },
  },
};

/** Details table: a long product name and a large notional. The table keeps
 * cells on one line (reference .table td nowrap), so the frame scrolls sideways. */
export const DetailsOverflow: Story = {
  args: {
    trade: {
      ...base,
      product_type: "Cross-currency basis swap with mark-to-market resets",
      notional_amount: 353238928.93,
    },
  },
};
