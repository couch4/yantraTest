"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { skipToken } from "@reduxjs/toolkit/query";
import { useGetTradeQuery, useListTradesQuery, useSubmitNoteMutation } from "@/lib/api/tradesApi";
import { TradeStatusSchema, type TradeStatus } from "@/lib/schemas";
import { emptyStatusCounts } from "@/lib/tradeStatus";
import { DrawerResizeHandle, useDrawerWidth } from "../DrawerResizeHandle";
import { FilterChips } from "../FilterChips";
import { StatusBand } from "../StatusBand";
import { TradeDrawer } from "../TradeDrawer";
import { TradesTable } from "../TradesTable";
import { useAppDispatch } from "@/lib/hooks";
import { openAssistant } from "@/lib/slices/uiSlice";
import { BulkBar, Button, CommentBox, EmptyState, Popover, Tooltip } from "../ui";
import * as TradesWorkspace from "./TradesWorkspace.styles";

function TableSkeleton() {
  return (
    <TradesWorkspace.Skeleton aria-busy="true" aria-label="Loading trades">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} />
      ))}
    </TradesWorkspace.Skeleton>
  );
}

const DRAWER_ID = "trade-drawer";

function parseStatuses(raw: string[]): TradeStatus[] {
  return raw.flatMap((s) => {
    const parsed = TradeStatusSchema.safeParse(s);
    return parsed.success ? [parsed.data] : [];
  });
}

function TradesWorkspaceComponent() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Workspace />
    </Suspense>
  );
}

/**
 * The trades list and the detail drawer, as one screen.
 *
 * The drawer's open state is the URL (`/trades/[id]`), so it can be linked and
 * the back button closes it. This component is mounted by the `trades` layout,
 * which stays mounted across `/trades` and `/trades/[id]`: the list keeps its
 * scroll position and data while the drawer slides, and the drawer's content is
 * kept for the length of the close transition.
 */
function Workspace() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useSearchParams();
  const routeId = useParams<{ id?: string }>().id;
  const statuses = parseStatuses(params.getAll("status"));

  // The status filter lives in the query string; carry it through open and close.
  const qs = params.toString();
  const suffix = qs ? `?${qs}` : "";
  const listHref = `/trades${suffix}`;
  const tradeHref = useCallback((id: string) => `/trades/${id}${suffix}`, [suffix]);

  const query = useListTradesQuery(statuses.length > 0 ? statuses : undefined);
  // Counts come from every trade, so a filter doesn't zero the other statuses.
  // With no filter this is the same request as `query` and is deduplicated.
  const all = useListTradesQuery(undefined);
  const trades = query.data ?? [];

  const counts = useMemo(() => {
    if (!all.data) return undefined;
    const acc = emptyStatusCounts();
    for (const t of all.data) acc[t.status] += 1;
    return acc;
  }, [all.data]);

  const setStatuses = (next: TradeStatus[]) => {
    const sp = new URLSearchParams();
    next.forEach((s) => sp.append("status", s));
    const q = sp.toString();
    router.replace(`${routeId ? `/trades/${routeId}` : "/trades"}${q ? `?${q}` : ""}`, {
      scroll: false,
    });
  };

  const toggle = (s: TradeStatus) =>
    setStatuses(
      statuses.includes(s)
        ? statuses.filter((x) => x !== s)
        : [...statuses, s],
    );

  // Drawer. `shownId` outlives `routeId` for the close transition, so the
  // content doesn't vanish while the column is still shrinking.
  const open = routeId !== undefined;
  const [shownId, setShownId] = useState(routeId);
  if (routeId && routeId !== shownId) setShownId(routeId);

  const detail = useGetTradeQuery(shownId ?? skipToken);

  // Row selection for bulk actions. `announcement` feeds the live region.
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [announcement, setAnnouncement] = useState("");
  const [submitNote] = useSubmitNoteMutation();

  const rowsMessage = (n: number) => `${n} ${n === 1 ? "row" : "rows"} selected`;
  const changeSelection = (ids: string[], on: boolean) => {
    const next = new Set(selected);
    for (const id of ids) {
      if (on) next.add(id);
      else next.delete(id);
    }
    setSelected(next);
    setAnnouncement(rowsMessage(next.size));
  };
  const clearSelection = () => {
    setSelected(new Set());
    setAnnouncement("Selection cleared");
  };
  const selectAll = () => {
    const next = new Set(trades.map((t) => t.id));
    setSelected(next);
    setAnnouncement(rowsMessage(next.size));
  };
  const postToSelected = (content: string) => {
    for (const tradeId of selected) submitNote({ tradeId, content });
  };
  const drawerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const drawerWidth = useDrawerWidth();

  const closeDrawer = useCallback(() => {
    const returnTo = routeId;
    const hadFocus = drawerRef.current?.contains(document.activeElement);
    router.push(listHref, { scroll: false });
    // Put focus back on the row that opened it.
    if (hadFocus && returnTo) {
      document
        .querySelector<HTMLElement>(`[data-trade-link="${CSS.escape(returnTo)}"]`)
        ?.focus({ preventScroll: true });
    }
  }, [router, listHref, routeId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const t = e.target as HTMLElement | null;
      // Escape belongs to a field being edited (it clears a search, abandons a note).
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeDrawer]);

  const openTrade = (id: string) => {
    // Switching trades replaces the entry, so one Back still returns to the list.
    if (open) router.replace(tradeHref(id), { scroll: false });
    else router.push(tradeHref(id), { scroll: false });
  };

  return (
    <TradesWorkspace.Grid
      ref={gridRef}
      data-drawer={open ? "open" : "closed"}
      style={{ "--dw": `${drawerWidth.width}px` } as CSSProperties}
    >
      <TradesWorkspace.Center aria-label="Trades">
        <FilterChips
          statuses={statuses}
          onRemoveStatus={() => setStatuses([])}
          onClear={() => setStatuses([])}
        />
        <StatusBand
          name="Trades"
          counts={counts}
          selected={statuses}
          onToggle={toggle}
        />

        <TradesWorkspace.Live role="status" aria-live="polite">
          {announcement}
        </TradesWorkspace.Live>

        <TradesWorkspace.Scroll>
          {query.isLoading ? (
            <TableSkeleton />
          ) : query.isError ? (
            <EmptyState
              title="Failed to load trades"
              description="Check the API is running on http://localhost:8000."
            />
          ) : trades.length === 0 ? (
            <EmptyState
              title={statuses.length > 0 ? "No trades match this filter" : "No trades"}
              description={
                statuses.length > 0 ? "Remove a status filter to see more trades." : undefined
              }
            />
          ) : (
            <TradesTable
              trades={trades}
              selectedId={routeId}
              hrefFor={tradeHref}
              onOpenTrade={openTrade}
              selectedRowIds={selected}
              onSelectionChange={changeSelection}
              onPostComment={(tradeId, content) => submitNote({ tradeId, content })}
              onAskArch={() => dispatch(openAssistant())}
            />
          )}
        </TradesWorkspace.Scroll>

        {selected.size > 0 ? (
          <BulkBar
            count={selected.size}
            total={trades.length}
            onSelectAll={selectAll}
            onClear={clearSelection}
          >
            <Popover
              placement="top"
              label={`Comment on ${selected.size} ${selected.size === 1 ? "trade" : "trades"}`}
              trigger={(p) => (
                <Button tone="ghost" surface="inverse" icon="chatbubbleempty" {...p}>
                  Add comment
                </Button>
              )}
            >
              {(close) => (
                <CommentBox
                  onSubmit={(text) => {
                    postToSelected(text);
                    close();
                  }}
                />
              )}
            </Popover>
            {/* Not wired to an API yet: shows the tooltip and does nothing. */}
            <Tooltip label="Not connected">
              {(describedBy) => (
                <Button
                  tone="primary"
                  color="danger"
                  surface="inverse"
                  icon="trash"
                  aria-disabled="true"
                  aria-describedby={describedBy}
                >
                  Cancel trades
                </Button>
              )}
            </Tooltip>
          </BulkBar>
        ) : null}
      </TradesWorkspace.Center>

      {/* Closed, the drawer is clipped by the grid but still in the tree: inert keeps it out of tab order and the accessibility tree. */}
      <DrawerResizeHandle
        containerRef={gridRef}
        width={drawerWidth.width}
        min={drawerWidth.min}
        max={drawerWidth.max}
        onResize={drawerWidth.setWidth}
        onReset={drawerWidth.reset}
        controls={DRAWER_ID}
      />

      <TradesWorkspace.Drawer
        ref={drawerRef}
        id={DRAWER_ID}
        aria-label="Trade detail"
        inert={!open}
      >
        {shownId ? (
          <TradeDrawer
            key={shownId}
            open={open}
            state={
              detail.currentData
                ? "ready"
                : detail.isError
                  ? "error"
                  : "loading"
            }
            trade={detail.currentData}
            onClose={closeDrawer}
          />
        ) : null}
      </TradesWorkspace.Drawer>
    </TradesWorkspace.Grid>
  );
}

export { TradesWorkspaceComponent as TradesWorkspace };
