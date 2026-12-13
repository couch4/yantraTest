"use client";

import { STATUS_LABEL, STATUS_ORDER } from "@/lib/tradeStatus";
import * as FilterChips from "./FilterChips.styles";
import type { FilterChipsProps } from "./FilterChips.types";

export type { FilterChipsProps } from "./FilterChips.types";

function FilterChipsComponent({ statuses, onRemoveStatus, onClear }: FilterChipsProps) {
  if (statuses.length === 0) return null;

  const value = STATUS_ORDER.filter((s) => statuses.includes(s))
    .map((s) => STATUS_LABEL[s])
    .join(", ");

  return (
    <FilterChips.Row role="group" aria-label="Active filters">
      <FilterChips.Chip>
        <FilterChips.Key>Status ·</FilterChips.Key> {value}
        <FilterChips.Remove
          type="button"
          aria-label="Remove the Status filter"
          onClick={onRemoveStatus}
        >
          {/* xmark glyph from the reference's icon set */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6.75827 17.2426L12.0009 12M17.2435 6.75736L12.0009 12M12.0009 12L6.75827 6.75736M12.0009 12L17.2435 17.2426" />
          </svg>
        </FilterChips.Remove>
      </FilterChips.Chip>
      <FilterChips.Clear type="button" onClick={onClear}>
        Clear
      </FilterChips.Clear>
    </FilterChips.Row>
  );
}

export { FilterChipsComponent as FilterChips };
