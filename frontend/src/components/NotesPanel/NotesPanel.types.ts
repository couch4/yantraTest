import type { Note, TradeStatus } from "@/lib/schemas";

export type NotesPanelProps = {
  tradeId: string;
  /** Comments can be added only while the trade is in a break status. */
  status: TradeStatus;
  /** Shown in API order. */
  notes: Note[];
};
