import { TradesWorkspace } from "@/components/TradesWorkspace";

/*
 * The list and the detail drawer share one screen, so the screen lives here and
 * persists across /trades and /trades/[id]. The pages below render nothing; they
 * exist so each URL resolves, and TradesWorkspace reads the route to open the drawer.
 */
export default function TradesLayout() {
  return <TradesWorkspace />;
}
