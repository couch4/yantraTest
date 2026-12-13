import { describe, it, expect, vi } from "vitest";
import { screen, within, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TradesTable } from "@/components/TradesTable";
import { ScrollArea } from "@/components/ui/ScrollArea";
import { renderWithProviders } from "./helpers";
import type { Trade } from "@/lib/schemas";

function makeTrade(
  partial: Partial<Trade> & { id: string; status: Trade["status"] },
): Trade {
  return {
    id: partial.id,
    trade_id: partial.trade_id ?? partial.id,
    counterparty_name: partial.counterparty_name ?? "Acme Bank",
    status: partial.status,
    currency_code: partial.currency_code ?? "USD",
    notional_amount: partial.notional_amount ?? 1_000_000,
    trade_date: partial.trade_date ?? "2026-01-15",
    maturity_date: partial.maturity_date ?? null,
    product_type: partial.product_type ?? "Interest Rate Swap",
    has_notes: partial.has_notes ?? false,
  };
}

describe("TradesTable", () => {
  it("renders a row per trade with the trade id linked to the detail page", () => {
    const trades: Trade[] = [
      makeTrade({ id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", trade_id: "MW-1001", status: "dispute" }),
      makeTrade({ id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", trade_id: "MW-1002", status: "confirmed" }),
    ];
    renderWithProviders(<TradesTable trades={trades} />);

    expect(screen.getByRole("link", { name: "MW-1001" })).toHaveAttribute(
      "href",
      "/trades/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    );
    expect(screen.getByRole("link", { name: "MW-1002" })).toBeInTheDocument();
  });

  it("renders the trade status for each row", () => {
    const trades: Trade[] = [
      makeTrade({ id: "cccccccc-cccc-cccc-cccc-cccccccccccc", status: "dispute" }),
    ];
    renderWithProviders(<TradesTable trades={trades} />);
    expect(screen.getByText("dispute")).toBeInTheDocument();
  });
});

const A = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
const B = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb";

function twoDisputes(extra: Partial<Trade> = {}): Trade[] {
  return [
    makeTrade({ id: A, trade_id: "MW-1001", status: "dispute", notional_amount: 5_000_000, ...extra }),
    makeTrade({ id: B, trade_id: "MW-1002", status: "dispute", notional_amount: 1_000_000, ...extra }),
  ];
}

describe("TradesTable grid", () => {
  it("only the active row link has tabindex 0", () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} />);
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.tabIndex)).toEqual([0, -1]);
  });

  it("ArrowDown and ArrowUp move focus to the next and previous row", async () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} />);
    const [first, second] = screen.getAllByRole("link");
    first.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(second).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(first).toHaveFocus();
  });

  it("band toggle hides the group's rows and sets aria-expanded", async () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} />);
    const toggle = screen.getByRole("button", { name: /dispute/i });
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: "MW-1001" })).not.toBeInTheDocument();

    await userEvent.click(toggle);
    expect(screen.getByRole("link", { name: "MW-1001" })).toBeInTheDocument();
  });

  it("header click sorts rows and sets aria-sort", async () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} />);
    const header = screen.getByRole("columnheader", { name: /Notional/ });
    await userEvent.click(within(header).getByRole("button", { name: "Notional" }));
    expect(header).toHaveAttribute("aria-sort", "ascending");
    expect(screen.getAllByRole("link")[0]).toHaveTextContent("MW-1002");

    await userEvent.click(within(header).getByRole("button", { name: "Notional" }));
    expect(header).toHaveAttribute("aria-sort", "descending");
    expect(screen.getAllByRole("link")[0]).toHaveTextContent("MW-1001");
  });

  it("row checkbox toggles the trade in the selection", async () => {
    const onSelectionChange = vi.fn();
    renderWithProviders(
      <TradesTable trades={twoDisputes()} onSelectionChange={onSelectionChange} />,
    );
    await userEvent.click(screen.getByRole("checkbox", { name: "Select MW-1001" }));
    expect(onSelectionChange).toHaveBeenCalledWith([A], true);
  });

  it("checkbox click does not call onOpenTrade", async () => {
    const onOpenTrade = vi.fn();
    renderWithProviders(
      <TradesTable trades={twoDisputes()} onOpenTrade={onOpenTrade} onSelectionChange={vi.fn()} />,
    );
    await userEvent.click(screen.getByRole("checkbox", { name: "Select MW-1001" }));
    expect(onOpenTrade).not.toHaveBeenCalled();
  });

  it("header checkbox selects all rows in the group", async () => {
    const onSelectionChange = vi.fn();
    renderWithProviders(
      <TradesTable trades={twoDisputes()} onSelectionChange={onSelectionChange} />,
    );
    await userEvent.click(screen.getByRole("checkbox", { name: /select all/i }));
    expect(onSelectionChange).toHaveBeenCalledWith([A, B], true);
  });

  it("header checkbox is indeterminate on partial selection", () => {
    renderWithProviders(
      <TradesTable trades={twoDisputes()} selectedRowIds={new Set([A])} onSelectionChange={vi.fn()} />,
    );
    const header = screen.getByRole("checkbox", { name: /select all/i });
    expect(header).toHaveProperty("indeterminate", true);
  });

  it("renders an Add a comment button per row", () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} onPostComment={vi.fn()} />);
    expect(screen.getAllByRole("button", { name: "Add a comment" })).toHaveLength(2);
  });

  it("comment slot opens the popover and not the drawer", async () => {
    const onOpenTrade = vi.fn();
    renderWithProviders(
      <TradesTable trades={twoDisputes()} onOpenTrade={onOpenTrade} onPostComment={vi.fn()} />,
    );
    await userEvent.click(screen.getAllByRole("button", { name: "Add a comment" })[0]);
    expect(screen.getByRole("dialog", { name: /comment/i })).toBeInTheDocument();
    expect(onOpenTrade).not.toHaveBeenCalled();
  });

  it("Post sends the note and closes the popover", async () => {
    const onPostComment = vi.fn();
    renderWithProviders(
      <TradesTable trades={twoDisputes()} onOpenTrade={vi.fn()} onPostComment={onPostComment} />,
    );
    await userEvent.click(screen.getAllByRole("button", { name: "Add a comment" })[0]);
    await userEvent.type(screen.getByRole("textbox", { name: "Comment" }), "Chasing the bank");
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    expect(onPostComment).toHaveBeenCalledWith(A, "Chasing the bank");
    expect(screen.queryByRole("dialog", { name: /comment/i })).not.toBeInTheDocument();
  });
});

/**
 * Selectors of the rules that paint the press layer. jsdom's cascade skips
 * `:has()` and `:active`, so the rules are read from the injected stylesheet
 * and matched with `Element.matches`. `:active` is dropped from the selector,
 * standing in for "while pressed", which jsdom can't simulate.
 */
function pressSelectors(): string[] {
  return [...document.styleSheets]
    .flatMap((sheet) => [...sheet.cssRules])
    .filter(
      (r): r is CSSStyleRule =>
        r instanceof CSSStyleRule &&
        r.style.getPropertyValue("--row-layer").trim() === "var(--state-press)",
    )
    .flatMap((r) => r.selectorText.split(","))
    .map((s) => s.replace(/:active/g, "").trim());
}

describe("TradesTable row layers", () => {
  it("selected row is not overridden by the press layer", () => {
    Element.prototype.scrollIntoView ??= () => {};
    renderWithProviders(
      <TradesTable
        trades={twoDisputes()}
        selectedId={A}
        selectedRowIds={new Set([B])}
        onOpenTrade={() => {}}
        onSelectionChange={() => {}}
      />,
    );
    const selectors = pressSelectors();
    expect(selectors.length).toBeGreaterThan(0);

    for (const link of screen.getAllByRole("link")) {
      link.focus();
      const cell = link.closest("td")!;
      expect(selectors.some((s) => cell.matches(s))).toBe(false);
    }
  });

  it("an unselected row takes the press layer when focused", () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} onOpenTrade={() => {}} />);
    const link = screen.getAllByRole("link")[0];
    link.focus();
    const cell = link.closest("td")!;
    expect(pressSelectors().some((s) => cell.matches(s))).toBe(true);
  });

  it("header cells use the quiet head tone under a group band", () => {
    renderWithProviders(<TradesTable trades={twoDisputes()} />);
    for (const th of screen.getAllByRole("columnheader")) {
      expect(getComputedStyle(th).background).toBe("var(--bg-default)");
    }
  });
});

describe("TradesTable pinned columns", () => {
  function cells() {
    renderWithProviders(<TradesTable trades={twoDisputes()} />);
    const head = screen.getAllByRole("columnheader");
    return {
      selectHead: head[0],
      idHead: screen.getByRole("columnheader", { name: "Trade ID" }),
      otherHead: screen.getByRole("columnheader", { name: "Counterparty" }),
      selectBody: screen.getAllByRole("checkbox", { name: /^Select MW-/ }).map((c) => c.closest("td")!),
      idBody: screen.getAllByRole("link").map((l) => l.closest("td")!),
      selectCol: document.querySelector('col[data-col="select"]')!,
    };
  }

  it("checkbox cells are sticky at left 0", () => {
    const { selectHead, selectBody } = cells();
    for (const cell of [selectHead, ...selectBody]) {
      expect(getComputedStyle(cell).position).toBe("sticky");
      expect(getComputedStyle(cell).left).toBe("0px");
    }
  });

  it("trade ID cells are sticky at the checkbox column width", () => {
    const { idHead, idBody, selectCol } = cells();
    const width = getComputedStyle(selectCol).width;
    expect(width).not.toBe("");
    for (const cell of [idHead, ...idBody]) {
      expect(getComputedStyle(cell).position).toBe("sticky");
      expect(getComputedStyle(cell).left).toBe(width);
    }
  });

  it("pinned header cells use the higher sticky layer", () => {
    const { selectHead, idHead, otherHead, selectBody, idBody } = cells();
    for (const cell of [selectHead, idHead]) {
      expect(getComputedStyle(cell).zIndex).toBe("calc(var(--layer-sticky) + 2)");
    }
    // The sticky header row sits one layer up; pinned body cells sit on the base sticky layer.
    expect(getComputedStyle(otherHead).zIndex).toBe("calc(var(--layer-sticky) + 1)");
    for (const cell of [...selectBody, ...idBody]) {
      expect(getComputedStyle(cell).zIndex).toBe("var(--layer-sticky)");
    }
  });

  it("trade ID cells carry the pinned divider shadow", () => {
    const { idHead, idBody, otherHead } = cells();
    const divider = "inset calc(-1 * var(--border-width-hairline)) 0 0 var(--border-divider)";
    for (const cell of [idHead, ...idBody]) {
      expect(getComputedStyle(cell).boxShadow).toBe(divider);
    }
    expect(getComputedStyle(otherHead).boxShadow).not.toBe(divider);
  });

  it("hides each pinned divider until its edge is scrolled under", () => {
    const { container } = renderWithProviders(
      <ScrollArea>
        <TradesTable trades={twoDisputes()} />
      </ScrollArea>,
    );
    const scroller = container.firstElementChild as HTMLElement;
    Object.defineProperties(scroller, {
      scrollWidth: { value: 1000, configurable: true },
      clientWidth: { value: 500, configurable: true },
      scrollLeft: { value: 0, writable: true, configurable: true },
    });
    fireEvent.scroll(scroller);

    const root = scroller.firstElementChild!;
    const idCell = screen.getAllByRole("link")[0].closest("td")!;
    const endCell = document.querySelector('td[data-pinned="end"]')!;
    const startDivider = "inset calc(-1 * var(--border-width-hairline)) 0 0 var(--border-divider)";
    const endDivider = "inset var(--border-width-hairline) 0 0 var(--border-divider)";

    // scrollLeft 0: no cells have slid under the leading edge yet.
    expect(root).not.toHaveAttribute("data-xscrolled-start");
    expect(getComputedStyle(idCell).boxShadow).not.toBe(startDivider);
    // The trailing divider is part of the docked cell: always drawn.
    expect(getComputedStyle(endCell).boxShadow).toBe(endDivider);

    scroller.scrollLeft = 250;
    fireEvent.scroll(scroller);
    expect(root).toHaveAttribute("data-xscrolled-start");
    expect(getComputedStyle(idCell).boxShadow).toBe(startDivider);
    expect(getComputedStyle(endCell).boxShadow).toBe(endDivider);

    scroller.scrollLeft = 0;
    fireEvent.scroll(scroller);
    expect(root).not.toHaveAttribute("data-xscrolled-start");
    expect(getComputedStyle(idCell).boxShadow).not.toBe(startDivider);
  });
});
