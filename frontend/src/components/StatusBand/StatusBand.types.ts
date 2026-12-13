import type { TradeStatus } from "@/lib/schemas";

export type StatusBandProps = {
  /** Page heading shown at the start of the band. */
  name: string;
  /** Per-status totals across all trades. Undefined while loading. */
  counts?: Record<TradeStatus, number>;
  selected: readonly TradeStatus[];
  onToggle: (status: TradeStatus) => void;
};
