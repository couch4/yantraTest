"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Badge } from "../ui/Badge";
import { Checkbox } from "../ui/Checkbox";
import { CommentBox } from "../ui/CommentBox";
import { IconButton } from "../ui/IconButton";
import { InlineAdd } from "../ui/InlineAdd";
import { Popover } from "../ui/Popover";
import { Tooltip } from "../ui/Tooltip";
import { formatDate, formatNotional } from "@/lib/format";
import { STATUS_ATTENTION, STATUS_LABEL, STATUS_ORDER } from "@/lib/tradeStatus";
import type { Trade, TradeStatus } from "@/lib/schemas";
import * as TradesTable from "./TradesTable.styles";
import type { TradesTableProps } from "./TradesTable.types";

export type { TradesTableProps } from "./TradesTable.types";

const defaultHref = (id: string) => `/trades/${id}`;

type SortKey = "trade_id" | "counterparty_name" | "status" | "notional_amount" | "product_type" | "trade_date";
type Sort = { key: SortKey; dir: "ascending" | "descending" };

const COLUMNS: { key: SortKey; label: string; number?: boolean }[] = [
  { key: "trade_id", label: "Trade ID" },
  { key: "counterparty_name", label: "Counterparty" },
  { key: "status", label: "Status" },
  { key: "notional_amount", label: "Notional", number: true },
  { key: "product_type", label: "Product" },
  { key: "trade_date", label: "Trade date" },
];

function sortRows(rows: Trade[], sort: Sort | undefined): Trade[] {
  if (!sort) return rows;
  const sign = sort.dir === "ascending" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = a[sort.key];
    const y = b[sort.key];
    const cmp = typeof x === "number" && typeof y === "number"
      ? x - y
      : String(x).localeCompare(String(y));
    return cmp * sign;
  });
}

function TradesTableComponent({
  trades,
  onOpenTrade,
  selectedId,
  hrefFor = defaultHref,
  selectedRowIds,
  onSelectionChange,
  onPostComment,
  onAskArch,
}: TradesTableProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [sorts, setSorts] = useState<Partial<Record<TradeStatus, Sort>>>({});
  const [collapsed, setCollapsed] = useState<Partial<Record<TradeStatus, true>>>({});
  const [focusId, setFocusId] = useState<string>();

  const sections = useMemo(() => {
    const byStatus = new Map<TradeStatus, Trade[]>();
    for (const t of trades) {
      const list = byStatus.get(t.status);
      if (list) list.push(t);
      else byStatus.set(t.status, [t]);
    }
    return STATUS_ORDER.flatMap((status) => {
      const rows = byStatus.get(status);
      return rows ? [{ status, rows: sortRows(rows, sorts[status]) }] : [];
    });
  }, [trades, sorts]);

  // The one row link in the tab order: the focused row, else the open trade, else the first shown.
  const shownIds = sections.flatMap((s) => (collapsed[s.status] ? [] : s.rows.map((r) => r.id)));
  const activeId =
    [focusId, selectedId].find((c) => c !== undefined && shownIds.includes(c)) ?? shownIds[0];

  // The pinned divider means "cells slide under here", so the leading edge's
  // divider shows only while the scroller is scrolled past 0. The trailing
  // divider is part of the docked cell and stays on. Outside a ScrollArea
  // (stories, tests) it stays on too, matching the static look.
  useEffect(() => {
    const root = rootRef.current;
    const scroller = root?.closest<HTMLElement>('[data-axis="both"], [data-axis="x"]');
    if (!root) return;
    if (!scroller) {
      root.toggleAttribute("data-xscrolled-start", true);
      return;
    }
    const update = () => {
      root.toggleAttribute("data-xscrolled-start", scroller.scrollLeft > 0);
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
    ro?.observe(scroller);
    ro?.observe(root);
    return () => {
      scroller.removeEventListener("scroll", update);
      ro?.disconnect();
    };
  }, []);

  // A trade opened from a link or the URL may be off screen; bring its row into view.
  useEffect(() => {
    if (!selectedId) return;
    document
      .querySelector<HTMLElement>(`[data-trade-link="${CSS.escape(selectedId)}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [selectedId]);

  const handleRowClick = (e: MouseEvent<HTMLTableRowElement>, rowId: string) => {
    // Links, buttons, checkboxes and the comment popover handle their own clicks.
    if ((e.target as HTMLElement).closest('a, button, input, label, textarea, [role="dialog"]')) return;
    onOpenTrade?.(rowId);
  };

  // Arrow keys move between row links across groups, as in a list.
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-trade-link]") ?? []);
    const i = links.indexOf(e.target as HTMLElement);
    const next = i < 0 ? undefined : links[i + (e.key === "ArrowDown" ? 1 : -1)];
    if (!next) return;
    e.preventDefault();
    next.focus();
    setFocusId(next.dataset.tradeLink);
  };

  const toggleSort = (status: TradeStatus, key: SortKey) =>
    setSorts((prev) => {
      const cur = prev[status];
      const dir: Sort["dir"] =
        cur?.key === key && cur.dir === "ascending" ? "descending" : "ascending";
      return { ...prev, [status]: { key, dir } };
    });

  const toggleCollapsed = (status: TradeStatus) =>
    setCollapsed((prev) => {
      const next = { ...prev };
      if (next[status]) delete next[status];
      else next[status] = true;
      return next;
    });

  return (
    <TradesTable.Root ref={rootRef} onKeyDown={handleKeyDown}>
      {sections.map(({ status, rows }) => {
        const headingId = `${id}-group-${status}`;
        const bodyId = `${id}-body-${status}`;
        const isOpen = !collapsed[status];
        const groupIds = rows.map((r) => r.id);
        const selectedInGroup = groupIds.filter((g) => selectedRowIds?.has(g)).length;
        const allSelected = rows.length > 0 && selectedInGroup === rows.length;
        const someSelected = selectedInGroup > 0 && !allSelected;
        const sort = sorts[status];

        return (
          <TradesTable.Group key={status} aria-labelledby={headingId}>
            <TradesTable.Band>
              <TradesTable.BandInner>
                <TradesTable.Label id={headingId}>
                  <TradesTable.Toggle
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={bodyId}
                    onClick={() => toggleCollapsed(status)}
                  >
                    <TradesTable.Lead aria-hidden="true">
                      <TradesTable.Dot
                        data-color={STATUS_ATTENTION[status] === "plain" ? undefined : STATUS_ATTENTION[status]}
                      />
                    </TradesTable.Lead>
                    {STATUS_LABEL[status]}
                  </TradesTable.Toggle>
                </TradesTable.Label>
                <TradesTable.Count>
                  {rows.length} {rows.length === 1 ? "trade" : "trades"}
                </TradesTable.Count>
              </TradesTable.BandInner>
            </TradesTable.Band>
            {isOpen ? (
              <TradesTable.Table id={bodyId} data-clickable={onOpenTrade ? "true" : undefined}>
                <colgroup>
                  <col data-col="select" />
                  <col data-col="id" />
                  <col data-col="counterparty" />
                  <col data-col="status" />
                  <col data-col="notional" />
                  <col data-col="product" />
                  <col data-col="date" />
                  <col data-col="comment" />
                  <col data-col="action" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col" data-kind="select" data-pinned="select">
                      <Checkbox
                        aria-label={`Select all ${STATUS_LABEL[status]} trades`}
                        checked={allSelected}
                        indeterminate={someSelected}
                        onChange={() => onSelectionChange?.(groupIds, !allSelected)}
                      />
                    </th>
                    {COLUMNS.map((col) => {
                      const active = sort?.key === col.key ? sort.dir : undefined;
                      return (
                        <th
                          key={col.key}
                          scope="col"
                          data-pinned={col.key === "trade_id" ? "id" : undefined}
                          data-kind={col.number ? "number" : undefined}
                          aria-sort={active}
                        >
                          <TradesTable.SortButton type="button" onClick={() => toggleSort(status, col.key)}>
                            {col.label}
                          </TradesTable.SortButton>
                        </th>
                      );
                    })}
                    <th scope="col">Latest comment</th>
                    <th scope="col" data-kind="actions" data-pinned="end" aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((t) => {
                    const checked = selectedRowIds?.has(t.id) ?? false;
                    return (
                      <tr
                        key={t.id}
                        data-open={t.id === selectedId ? "true" : undefined}
                        data-selected={checked ? "true" : undefined}
                        onClick={(e) => handleRowClick(e, t.id)}
                      >
                        <td data-kind="select" data-pinned="select">
                          <Checkbox
                            aria-label={`Select ${t.trade_id}`}
                            checked={checked}
                            onChange={(e) => onSelectionChange?.([t.id], e.target.checked)}
                          />
                        </td>
                        <td data-kind="tabular" data-pinned="id">
                          <TradesTable.TradeLink
                            href={hrefFor(t.id)}
                            replace={selectedId !== undefined}
                            scroll={false}
                            data-trade-link={t.id}
                            tabIndex={t.id === activeId ? 0 : -1}
                            aria-current={t.id === selectedId ? "true" : undefined}
                          >
                            {t.trade_id}
                          </TradesTable.TradeLink>
                        </td>
                        <td>{t.counterparty_name}</td>
                        <td>
                          <Badge tone="neutral" variant="outlined">
                            {t.status}
                          </Badge>
                        </td>
                        <td data-kind="number">
                          {formatNotional(t.notional_amount, t.currency_code)}
                        </td>
                        <td>{t.product_type}</td>
                        <td data-kind="tabular">{formatDate(t.trade_date)}</td>
                        <td>
                          <Popover
                            label={`Comment on ${t.trade_id}`}
                            trigger={(p) => <InlineAdd {...p} label="Add a comment" icon="chatbubbleempty" textIcon="chatlines" />}
                          >
                            {(close) => (
                              <CommentBox
                                onSubmit={(text) => {
                                  onPostComment?.(t.id, text);
                                  close();
                                }}
                              />
                            )}
                          </Popover>
                        </td>
                        {/* .table-cell[data-kind="actions"][data-pinned] with tableButtonHTML({icon:"brain"}) */}
                        <td data-kind="actions" data-pinned="end">
                          <Tooltip label="Arch’s recommendation">
                            {(describedBy) => (
                              <IconButton
                                icon="brain"
                                size="md"
                                aria-label={`Arch’s recommendation for ${t.trade_id}`}
                                aria-describedby={describedBy}
                                onClick={() => onAskArch?.(t.id)}
                              />
                            )}
                          </Tooltip>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </TradesTable.Table>
            ) : null}
          </TradesTable.Group>
        );
      })}
    </TradesTable.Root>
  );
}

export { TradesTableComponent as TradesTable };
