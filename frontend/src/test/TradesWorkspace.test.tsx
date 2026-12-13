import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders, ruleFor } from "./helpers";
import { ICON_PATHS, type IconName } from "@/components/ui/Icon";
import { TradesWorkspace } from "@/components/TradesWorkspace";
import type { Trade } from "@/lib/schemas";

const { trades, submitNote } = vi.hoisted(() => {
  const mk = (id: string, trade_id: string): Trade => ({
    id,
    trade_id,
    counterparty_name: "Acme Bank",
    status: "dispute",
    currency_code: "USD",
    notional_amount: 1_000_000,
    trade_date: "2026-01-15",
    maturity_date: null,
    product_type: "Interest Rate Swap",
    has_notes: false,
  });
  return {
    trades: [
      mk("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "MW-1001"),
      mk("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", "MW-1002"),
      mk("cccccccc-cccc-cccc-cccc-cccccccccccc", "MW-1003"),
    ],
    submitNote: vi.fn(),
  };
});

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

vi.mock("@/lib/api/tradesApi", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api/tradesApi")>()),
  useListTradesQuery: () => ({ data: trades, isLoading: false, isError: false }),
  useGetTradeQuery: () => ({ currentData: undefined, isError: false }),
  useSubmitNoteMutation: () => [submitNote, {}],
}));

function rowBox(tradeId: string) {
  return screen.getByRole("checkbox", { name: `Select ${tradeId}` });
}

function bulkBar() {
  return screen.queryByRole("region", { name: "Selected rows" });
}

/**
 * The reference icons whose glyph markup a button draws. A list, because some
 * names share a glyph (`close` and `xmark`).
 */
function iconsOf(button: HTMLElement): IconName[] {
  const svg = button.querySelector("svg");
  if (!svg) return [];
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  return (Object.keys(ICON_PATHS) as IconName[]).filter((name) => {
    probe.innerHTML = ICON_PATHS[name];
    return probe.innerHTML === svg.innerHTML;
  });
}

async function showBulkBar() {
  renderWithProviders(<TradesWorkspace />);
  await userEvent.click(rowBox("MW-1001"));
  return bulkBar()!;
}

/** The scroll container: the element holding the rows. */
function scroller() {
  return rowBox("MW-1001").closest("table")!.closest("section[aria-label='Trades'] > *")!;
}

beforeEach(() => {
  submitNote.mockClear();
});

describe("TradesWorkspace", () => {
  it("bulk bar shows N trades selected", async () => {
    renderWithProviders(<TradesWorkspace />);
    expect(bulkBar()).not.toBeInTheDocument();

    await userEvent.click(rowBox("MW-1001"));
    await userEvent.click(rowBox("MW-1002"));
    expect(bulkBar()).toHaveTextContent("2 trades selected");
  });

  it("Clear deselects all and hides the bulk bar", async () => {
    renderWithProviders(<TradesWorkspace />);
    await userEvent.click(rowBox("MW-1001"));
    await userEvent.click(within(bulkBar()!).getByRole("button", { name: "Clear" }));

    expect(bulkBar()).not.toBeInTheDocument();
    expect(rowBox("MW-1001")).not.toBeChecked();
  });

  it("Select all checks every visible row", async () => {
    renderWithProviders(<TradesWorkspace />);
    await userEvent.click(rowBox("MW-1001"));
    await userEvent.click(within(bulkBar()!).getByRole("button", { name: /^Select all/ }));

    for (const t of trades) expect(rowBox(t.trade_id)).toBeChecked();
    expect(bulkBar()).toHaveTextContent("3 trades selected");
  });

  it("live region announces rows selected and selection cleared", async () => {
    renderWithProviders(<TradesWorkspace />);
    const status = screen.getByRole("status");

    await userEvent.click(rowBox("MW-1001"));
    await userEvent.click(rowBox("MW-1002"));
    expect(status).toHaveTextContent("2 rows selected");

    await userEvent.click(within(bulkBar()!).getByRole("button", { name: "Clear" }));
    expect(status).toHaveTextContent("Selection cleared");
  });

  it("bulk comment posts a note per selected trade", async () => {
    renderWithProviders(<TradesWorkspace />);
    await userEvent.click(rowBox("MW-1001"));
    await userEvent.click(rowBox("MW-1002"));

    await userEvent.click(within(bulkBar()!).getByRole("button", { name: "Add comment" }));
    await userEvent.type(screen.getByRole("textbox", { name: "Comment" }), "Chasing both");
    await userEvent.click(screen.getByRole("button", { name: "Post" }));

    expect(submitNote).toHaveBeenCalledTimes(2);
    expect(submitNote).toHaveBeenCalledWith({ tradeId: trades[0].id, content: "Chasing both" });
    expect(submitNote).toHaveBeenCalledWith({ tradeId: trades[1].id, content: "Chasing both" });
  });

  it("Select all button renders the doublecheck icon", async () => {
    const bar = await showBulkBar();
    expect(iconsOf(within(bar).getByRole("button", { name: /^Select all/ }))).toContain("doublecheck");
  });

  it("Clear button renders the xmark icon", async () => {
    const bar = await showBulkBar();
    expect(iconsOf(within(bar).getByRole("button", { name: "Clear" }))).toContain("xmark");
  });

  it("Add comment button renders its icon", async () => {
    const bar = await showBulkBar();
    // The reference's bulk "Add comment" action uses chatbubbleempty.
    expect(iconsOf(within(bar).getByRole("button", { name: "Add comment" }))).toContain("chatbubbleempty");
  });

  it("bulk bar is a sibling after the scroller, not inside it", async () => {
    const bar = await showBulkBar();
    const scroll = scroller();
    expect(scroll).not.toContainElement(bar);
    expect(bar.parentElement).toBe(scroll.parentElement);
    expect(scroll.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("scroller stays the flexing child while the bulk bar is shown", async () => {
    const bar = await showBulkBar();
    const scroll = scroller();
    expect(getComputedStyle(scroll).flexGrow).toBe("1");
    expect(getComputedStyle(scroll).flexShrink).toBe("1");
    expect(getComputedStyle(scroll).minHeight).toBe("0");
    expect(getComputedStyle(bar).flexGrow).toBe("0");
    expect(getComputedStyle(bar).flexShrink).toBe("0");
  });

  it("scroller applies the custom vertical scrollbar", () => {
    renderWithProviders(<TradesWorkspace />);
    const scroll = scroller();
    // jsdom keeps the `overflow` shorthand unexpanded; "auto" scrolls both axes.
    expect(getComputedStyle(scroll).overflow).toBe("auto");
    expect(ruleFor(scroll, "")).toContain(
      "scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track)",
    );
    expect(ruleFor(scroll, "::-webkit-scrollbar")).toMatch(/width:var\(--scrollbar-size\)/);
    expect(ruleFor(scroll, "::-webkit-scrollbar-thumb")).toContain("background:var(--scrollbar-thumb)");
  });

  it("scroller applies the custom horizontal scrollbar", () => {
    renderWithProviders(<TradesWorkspace />);
    const scroll = scroller();
    expect(getComputedStyle(scroll).overflow).toBe("auto");
    expect(ruleFor(scroll, "::-webkit-scrollbar")).toMatch(/height:var\(--scrollbar-size\)/);
    expect(ruleFor(scroll, "::-webkit-scrollbar-track")).toContain("background:var(--scrollbar-track)");
  });

  it("bulk bar offers Cancel trades, described as Not connected", async () => {
    const bar = await showBulkBar();
    const cancel = within(bar).getByRole("button", { name: "Cancel trades" });
    expect(cancel).toHaveAccessibleDescription("Not connected");
  });
});

