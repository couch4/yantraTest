# Trades grid scroll and bulk bar: tickets

Source: pinned columns, a docked bulk bar, custom scrollbars and in-table scrolling, against `design/reference.html`.
Tests live in `frontend/src/test/<Name>.test.tsx`; names are `File › test`.

## Design system

- [x] A shared scrollbar style gives a scroll container the reference sunken track and strong-border thumb (`.center::-webkit-scrollbar*`, plus `scrollbar-color` for Firefox). Acceptance test: `scrollbar.test.tsx › scrollbar style applies the reference track and thumb`.

## Components

- [x] The row checkbox column stays pinned to the left edge while the table scrolls sideways. Acceptance test: `TradesTable.test.tsx › checkbox cells are sticky at left 0`.
- [x] The Trade ID column stays pinned beside the checkbox column while the table scrolls sideways. Acceptance test: `TradesTable.test.tsx › trade ID cells are sticky at the checkbox column width`. (after: The row checkbox column stays pinned to the left edge while the table scrolls sideways)
- [x] Pinned header cells sit above pinned body cells and the sticky header row. Acceptance test: `TradesTable.test.tsx › pinned header cells use the higher sticky layer`. (after: The Trade ID column stays pinned beside the checkbox column while the table scrolls sideways)
- [x] The last pinned column shows a divider edge so scrolled cells read as passing under it. Acceptance test: `TradesTable.test.tsx › trade ID cells carry the pinned divider shadow`. (after: The Trade ID column stays pinned beside the checkbox column while the table scrolls sideways)
- [x] Select all in the bulk bar shows the reference `doublecheck` icon. Acceptance test: `TradesWorkspace.test.tsx › Select all button renders the doublecheck icon`.
- [x] Clear in the bulk bar shows the reference `xmark` icon. Acceptance test: `TradesWorkspace.test.tsx › Clear button renders the xmark icon`.
- [x] Add comment in the bulk bar shows the icon the reference uses for that action. Acceptance test: `TradesWorkspace.test.tsx › Add comment button renders its icon`.

## Features

- [x] The bulk bar is docked at the bottom of the work area, outside the scroller, so it never scrolls with the rows. Acceptance test: `TradesWorkspace.test.tsx › bulk bar is a sibling after the scroller, not inside it`.
- [x] When the bulk bar appears, the table scroller keeps flexing and scrolls its rows instead of pushing content below the fold. Acceptance test: `TradesWorkspace.test.tsx › scroller stays the flexing child while the bulk bar is shown`. (after: The bulk bar is docked at the bottom of the work area, outside the scroller, so it never scrolls with the rows)
- [x] The table scroller uses the custom scrollbar for vertical scrolling. Acceptance test: `TradesWorkspace.test.tsx › scroller applies the custom vertical scrollbar`. (after: A shared scrollbar style gives a scroll container the reference sunken track and strong-border thumb)
- [x] The table scroller uses the custom scrollbar for horizontal scrolling. Acceptance test: `TradesWorkspace.test.tsx › scroller applies the custom horizontal scrollbar`. (after: The table scroller uses the custom scrollbar for vertical scrolling)
