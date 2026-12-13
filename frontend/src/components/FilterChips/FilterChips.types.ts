import type { TradeStatus } from "@/lib/schemas";

export type FilterChipsProps = {
  /** Active status filter. The row renders nothing when it is empty. */
  statuses: readonly TradeStatus[];
  /** Removes the whole Status filter (the chip's ×). */
  onRemoveStatus: () => void;
  /** Clears every filter. */
  onClear: () => void;
};
