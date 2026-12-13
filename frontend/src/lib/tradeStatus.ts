import type { TradeStatus } from "./schemas";

/** Display order: attention statuses first, as in the reference's Lattice band. */
export const STATUS_ORDER: readonly TradeStatus[] = [
  "dispute",
  "error",
  "submitted",
  "confirmed",
  "deleted",
];

export const STATUS_LABEL: Record<TradeStatus, string> = {
  dispute: "Disputed",
  error: "Errored",
  submitted: "Submitted",
  confirmed: "Confirmed",
  deleted: "Deleted",
};

/** Colour of a status in the band and chips: `plain` is neutral ink. */
export type StatusAttention = "warning" | "danger" | "plain";

export const STATUS_ATTENTION: Record<TradeStatus, StatusAttention> = {
  dispute: "warning",
  error: "danger",
  submitted: "plain",
  confirmed: "plain",
  deleted: "plain",
};

export function emptyStatusCounts(): Record<TradeStatus, number> {
  return { dispute: 0, submitted: 0, confirmed: 0, deleted: 0, error: 0 };
}
