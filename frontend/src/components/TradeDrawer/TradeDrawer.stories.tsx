import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Provider } from "react-redux";
import "@/lib/ds/tokens.css";
import { store } from "@/lib/store";
import type { TradeDetail } from "@/lib/schemas";
import { TradeDrawer } from ".";

const trade: TradeDetail = {
  id: "3f1c2a8e-6d4b-4e7a-9b1f-2c5d8e9a0b1c",
  trade_id: "MX_41122045390",
  counterparty_name: "JP Morgan",
  status: "dispute",
  currency_code: "USD",
  notional_amount: 70000000,
  trade_date: "2026-08-11",
  maturity_date: "2027-02-15",
  product_type: "Forward Rate Agreement",
  has_notes: true,
  emails: [
    {
      id: 1,
      from_name: "JP Morgan Confirms",
      from_address: "confirms.query@jpmorgan.example",
      to: [{ name: "Trade Support", address: "tradesupport@ops.example" }],
      cc: [],
      subject: "MX_41122045390 - day count query",
      body: "Hello,\n\nOur confirm shows ACT/365F on the FRA. Please check your booking.\n\nKind regards,\nJP Morgan",
      sent_at: "2026-08-13T08:19:00Z",
    },
  ],
  notes: [
    {
      id: 1,
      trade_id: "3f1c2a8e-6d4b-4e7a-9b1f-2c5d8e9a0b1c",
      content: "Asked the desk which day count was agreed.",
      created_at: "2026-08-13T08:30:00Z",
    },
  ],
};

const meta = {
  title: "components/TradeDrawer",
  component: TradeDrawer,
  decorators: [
    (Story) => (
      // The Notes tab saves through the API slice, so it needs the store.
      <Provider store={store}>
        <div data-theme="light" style={{ width: 450, height: 640, display: "flex", flexDirection: "column" }}>
          <Story />
        </div>
      </Provider>
    ),
  ],
  parameters: { layout: "fullscreen" },
  args: { trade, state: "ready", open: true, onClose: () => {} },
} satisfies Meta<typeof TradeDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Overview tab. Switch to Emails and Activity with the tab bar (arrow keys also move between tabs). */
export const Ready: Story = {};

/** A trade with no emails or notes: each tab's empty state. */
export const ReadyEmpty: Story = {
  args: { trade: { ...trade, has_notes: false, emails: [], notes: [] } },
};

/** Not a break status: the Activity tab has no comment box. */
export const ReadyConfirmed: Story = { args: { trade: { ...trade, status: "confirmed" } } };
export const Loading: Story = { args: { trade: undefined, state: "loading" } };
export const Failed: Story = { args: { trade: undefined, state: "error" } };
