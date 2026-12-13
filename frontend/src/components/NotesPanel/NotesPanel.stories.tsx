import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Provider } from "react-redux";
import "@/lib/ds/tokens.css";
import { store } from "@/lib/store";
import type { Note } from "@/lib/schemas";
import { NotesPanel } from ".";

const tradeId = "3f1c2a8e-6d4b-4e7a-9b1f-2c5d8e9a0b1c";

const notes: Note[] = [
  {
    id: 1,
    trade_id: tradeId,
    content: "Chased JP Morgan for the confirm; they are checking the day count.",
    created_at: "2026-08-13T08:12:00Z",
  },
  {
    id: 2,
    trade_id: tradeId,
    content: "Desk confirms ACT/360 was agreed.\nAmend requested.",
    created_at: "2026-08-13T09:40:00Z",
  },
];

const meta = {
  title: "components/NotesPanel",
  component: NotesPanel,
  decorators: [
    (Story) => (
      // Submitting goes through the API slice, so the panel needs the store.
      <Provider store={store}>
        <div data-theme="light" style={{ width: 450 }}>
          <Story />
        </div>
      </Provider>
    ),
  ],
  args: { tradeId, status: "dispute", notes: [] },
} satisfies Meta<typeof NotesPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A break with no notes: the comment box, then "No events yet." */
export const EmptyCanComment: Story = {};

/** A break with notes, shown as event rows. */
export const WithNotes: Story = { args: { notes } };

/** Not a break status: no comment box, a meta line explains why. */
export const ReadOnly: Story = { args: { status: "confirmed", notes } };

export const ReadOnlyEmpty: Story = { args: { status: "confirmed" } };
