import type { ReactNode } from "react";
import type { TradeDetail } from "@/lib/schemas";

export type TradeMetadataProps = {
  trade: TradeDetail;
  /** Rendered at the header's end, e.g. a close button. */
  actions?: ReactNode;
};

export type TradeHeaderProps = TradeMetadataProps & {
  /** Id for the title, so a container can name itself by it. */
  titleId?: string;
};
