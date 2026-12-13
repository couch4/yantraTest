import type { ReactNode } from "react";
import type { IconName } from "../ui/Icon";

export type DrawerModuleProps = {
  /** The caption (.drawer-module-cap), uppercase by the caption role. */
  heading: string;
  /** Appended to the caption after a middle dot, as the reference does ("Emails · 4"). */
  count?: number;
  /** A glyph before the caption (.event-log-cap). */
  icon?: IconName;
  /** A meta line under the caption (.drawer-module-meta). */
  meta?: string;
  /**
   * Leaves out the .drawer-module-body grid, for a module that spaces its own
   * children (the event log: comment box, then a list with its own margin).
   */
  bare?: boolean;
  children: ReactNode;
};
