import type { ReactNode } from "react";

export type BulkBarProps = {
  /** Number of selected rows. Drives the "N trades selected" text. */
  count: number;
  /** Actions. Pass `surface="inverse"` buttons: ghost, or primary for the destructive one. */
  children?: ReactNode;
  /**
   * Rows that "Select all" would check. The button shows only while some are
   * unchecked (count < total), labelled "Select all · total", as in the reference.
   */
  total?: number;
  onSelectAll?: () => void;
  onClear: () => void;
};
