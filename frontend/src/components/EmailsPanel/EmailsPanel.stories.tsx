import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import type { Email } from "@/lib/schemas";
import { EmailsPanel } from ".";

const emails: Email[] = [
  {
    id: 1,
    from_name: "Benjamin Linus",
    from_address: "b.linus@ops.example",
    to: [{ name: "Charlie Pace", address: "c.pace@ops.example" }],
    cc: [],
    subject: "Trade MW-301629 - counterparty follow-up",
    body: "Team,\n\nThe disputed fields on trade MW-301629 with Bank of America are still outstanding. Key discrepancy is on the notional amount.\n\nLet's get this sorted before end of week.\n\nBest,\nBenjamin Linus",
    sent_at: "2024-10-27T09:23:00Z",
  },
  {
    id: 2,
    from_name: "Desmond Hume",
    from_address: "d.hume@ops.example",
    to: [
      { name: "Frank Lapidus", address: "f.lapidus@ops.example" },
      { name: "Benjamin Linus", address: "b.linus@ops.example" },
    ],
    cc: [{ name: "John Locke", address: "j.locke@ops.example" }],
    subject: "RE: Discrepancy on trade MW-301629",
    body: "Hi,\n\nFollowing up on the unmatched FX Option trade MW-301629. Bank of America has no record of it.\n\nRegards,\nDesmond Hume",
    sent_at: "2024-10-28T14:24:00Z",
  },
];

const meta = {
  title: "components/EmailsPanel",
  component: EmailsPanel,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ width: 450 }}>
        <Story />
      </div>
    ),
  ],
  args: { emails },
} satisfies Meta<typeof EmailsPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** API order, every card open. Click a card's head to fold it: the preview line appears. */
export const Thread: Story = {};

/** One email with no subject: the keep row disappears while it is open. */
export const NoSubject: Story = { args: { emails: [{ ...emails[0], subject: null }] } };

export const Empty: Story = { args: { emails: [] } };
