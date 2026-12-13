import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import type { Trade } from "@/lib/schemas";
import { TradesTable } from ".";

let n = 0;
function trade(partial: Partial<Trade> & Pick<Trade, "status">): Trade {
  n += 1;
  return {
    id: `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`,
    trade_id: `MX_5532694${String(8400 + n)}`,
    counterparty_name: "Morgan Stanley",
    currency_code: "USD",
    notional_amount: 180_000_000,
    trade_date: "2026-08-12",
    maturity_date: null,
    product_type: "Interest Rate Swap",
    has_notes: false,
    ...partial,
  };
}

const trades: Trade[] = [
  trade({ status: "dispute" }),
  trade({
    status: "dispute",
    counterparty_name: "Goldman Sachs",
    notional_amount: 95_000_000,
    product_type: "Overnight Index Swap",
  }),
  trade({
    status: "dispute",
    counterparty_name: "JP Morgan",
    notional_amount: 70_000_000,
    product_type: "Forward Rate Agreement",
    currency_code: "EUR",
  }),
  trade({
    status: "error",
    counterparty_name: "Barclays",
    notional_amount: 45_000_000,
  }),
  trade({
    status: "submitted",
    counterparty_name: "Deutsche Bank",
    currency_code: "GBP",
    notional_amount: 55_000_000,
  }),
  trade({ status: "confirmed", counterparty_name: "BNP Paribas" }),
  trade({ status: "deleted", counterparty_name: "Citi" }),
];

const meta = {
  title: "components/TradesTable",
  component: TradesTable,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { trades, onOpenTrade: () => {} },
} satisfies Meta<typeof TradesTable>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Grouped by status. Hover a row for the hover tint, press it for the press tint, and Tab to an ID for the focus tint. */
export const Grouped: Story = {};

/** One group (as when filtered to a single status). */
export const SingleGroup: Story = {
  args: { trades: trades.filter((t) => t.status === "dispute") },
};

/** One trade: the count reads "1 trade". */
export const SingleTrade: Story = {
  args: { trades: trades.slice(0, 1) },
};

/** No onOpenTrade: rows are not clickable, so there's no pointer and no hover tint. */
export const NotClickable: Story = {
  args: { onOpenTrade: undefined },
};

/** Long values truncate with an ellipsis inside fixed columns. */
export const LongContent: Story = {
  args: {
    trades: [
      trade({
        status: "submitted",
        trade_id: "MX_55326948469-AMEND-03-NOVATION-7F3A9C2E",
        counterparty_name:
          "Northbridge Capital Markets International Holdings LLP",
        product_type: "Cross Currency Basis Swap with Mark-to-Market Reset",
        notional_amount: 12_345_678_901,
      }),
    ],
  },
};

/** No trades: renders nothing. The page shows the empty state. */
export const Empty: Story = { args: { trades: [] } };
