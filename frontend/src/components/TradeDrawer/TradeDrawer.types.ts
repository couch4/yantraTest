import type { TradeDetail } from "@/lib/schemas";

export const DRAWER_TABS = ["overview", "emails", "activity"] as const;
export type DrawerTab = (typeof DRAWER_TABS)[number];

export type TradeDrawerProps = {
  /** The trade, once loaded. */
  trade?: TradeDetail;
  state: "loading" | "error" | "ready";
  /** Whether the drawer is on screen. Focus moves to the title when it opens on a trade. */
  open: boolean;
  onClose: () => void;
};
