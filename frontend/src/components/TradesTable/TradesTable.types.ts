import type { Trade } from "@/lib/schemas";

export type TradesTableProps = {
  trades: Trade[];
  /** Called when a row is clicked outside its trade-ID link. Makes rows clickable. */
  onOpenTrade?: (id: string) => void;
  /** The trade whose detail is open; its row is marked and kept in view. */
  selectedId?: string;
  /** Where a trade's ID link goes. Defaults to `/trades/[id]`. */
  hrefFor?: (id: string) => string;
  /** Trades picked with their row checkbox. */
  selectedRowIds?: ReadonlySet<string>;
  /** Called with the trade ids a checkbox changed, and whether they are now selected. */
  onSelectionChange?: (ids: string[], selected: boolean) => void;
  /** Called with a trade id and the trimmed text when a note is posted from its comment slot. */
  onPostComment?: (tradeId: string, text: string) => void;
  /** Called with a trade id when its row's Arch (brain) button is pressed. */
  onAskArch?: (tradeId: string) => void;
};
