"use client";

import { useEffect, useState } from "react";
import { EmailsPanel } from "../EmailsPanel";
import { NotesPanel } from "../NotesPanel";
import { TradeDetails, TradeHeader } from "../TradeMetadata";
import { EmptyState, IconButton, Tabs, tabPanelProps } from "../ui";
import * as TradeDrawer from "./TradeDrawer.styles";
import type { DrawerTab, TradeDrawerProps } from "./TradeDrawer.types";

export type { DrawerTab, TradeDrawerProps } from "./TradeDrawer.types";

const TITLE_ID = "trade-drawer-title";
const TAB_PREFIX = "trade-drawer";

/**
 * The trade detail drawer: the reference's .drawer > .side-panel with a
 * drawer header, a tab bar and a scrolling panel.
 */
function TradeDrawerComponent({ trade, state, open, onClose }: TradeDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>("overview");

  // Move focus to the title when a trade arrives, so keyboard and screen-reader
  // users land in the drawer they just opened.
  const tradeId = trade?.id;
  useEffect(() => {
    if (!open || !tradeId) return;
    document.getElementById(TITLE_ID)?.focus({ preventScroll: true });
  }, [open, tradeId]);

  const close = (
    <IconButton icon="close" size="sm" aria-label="Close detail" onClick={onClose} />
  );

  if (state !== "ready" || !trade) {
    return (
      <TradeDrawer.Panel aria-label="Trade detail" aria-busy={state === "loading" || undefined}>
        <TradeDrawer.HeadSkeleton>
          <TradeDrawer.SkeletonLines aria-hidden="true">
            {state === "loading" ? (
              <>
                <span />
                <span />
              </>
            ) : null}
          </TradeDrawer.SkeletonLines>
          {close}
        </TradeDrawer.HeadSkeleton>
        {state === "error" ? (
          <EmptyState
            title="Couldn't load this trade"
            description="Check the API is running on http://localhost:8000."
          />
        ) : null}
      </TradeDrawer.Panel>
    );
  }

  return (
    <TradeDrawer.Panel aria-labelledby={TITLE_ID}>
      <TradeDrawer.Top>
        <TradeHeader trade={trade} titleId={TITLE_ID} actions={close} />
        <Tabs
          kind="bar"
          aria-label="Detail sections"
          idPrefix={TAB_PREFIX}
          value={tab}
          onChange={setTab}
          items={[
            { id: "overview", label: "Overview" },
            { id: "emails", label: "Emails" },
            { id: "activity", label: "Activity" },
          ]}
        />
      </TradeDrawer.Top>
      <TradeDrawer.Body>
        <TradeDrawer.TabPanel {...tabPanelProps(TAB_PREFIX, tab)}>
          {tab === "overview" ? (
            <TradeDetails trade={trade} />
          ) : tab === "emails" ? (
            <EmailsPanel emails={trade.emails} />
          ) : (
            <NotesPanel tradeId={trade.id} status={trade.status} notes={trade.notes} />
          )}
        </TradeDrawer.TabPanel>
      </TradeDrawer.Body>
    </TradeDrawer.Panel>
  );
}

export { TradeDrawerComponent as TradeDrawer };
