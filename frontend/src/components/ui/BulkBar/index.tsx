"use client";

import { Button } from "../Button";
import * as BulkBar from "./BulkBar.styles";
import type { BulkBarProps } from "./BulkBar.types";

export type { BulkBarProps } from "./BulkBar.types";

/* Order follows reference bulkBarHTML: count, actions, Select all, Clear. */
function BulkBarComponent({ count, children, total, onSelectAll, onClear }: BulkBarProps) {
  const canSelectAll = onSelectAll && total !== undefined && count < total;
  return (
    <BulkBar.Root role="region" aria-label="Selected rows">
      <BulkBar.Count>
        {count} {count === 1 ? "trade" : "trades"} selected
      </BulkBar.Count>
      {children ? <BulkBar.Actions>{children}</BulkBar.Actions> : null}
      {canSelectAll ? (
        <Button tone="ghost" surface="inverse" icon="doublecheck" onClick={onSelectAll}>
          Select all · {total}
        </Button>
      ) : null}
      <Button tone="ghost" surface="inverse" icon="xmark" onClick={onClear}>
        Clear
      </Button>
    </BulkBar.Root>
  );
}

export { BulkBarComponent as BulkBar };
