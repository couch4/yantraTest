# Trades grid: tickets

Source: design review of the trades grid against the reference Lattice table.
Tests live in `frontend/src/test/<Name>.test.tsx`; names are `File › test`.

## Design system

- [x] Checkbox renders the reference `.cb` box with checked, unchecked and disabled states. Acceptance test: `Checkbox.test.tsx › reflects checked state and toggles on click`.
- [x] Checkbox shows a mixed state when `indeterminate` is set. Acceptance test: `Checkbox.test.tsx › sets indeterminate on the input and aria-checked mixed`. (after: Checkbox renders the reference `.cb` box with checked, unchecked and disabled states)
- [x] InlineAdd shows a tertiary placeholder label that swaps its icon on hover and focus. Acceptance test: `InlineAdd.test.tsx › renders the rest label and icon as a button`.
- [x] InlineAdd shows filled text with its text icon when a value is given. Acceptance test: `InlineAdd.test.tsx › renders filled text in place of the placeholder`. (after: InlineAdd shows a tertiary placeholder label that swaps its icon on hover and focus)
- [x] Popover opens anchored to its trigger and sets `aria-expanded`. Acceptance test: `Popover.test.tsx › opens on trigger click and marks the trigger expanded`.
- [x] Popover closes on Escape and returns focus to its trigger. Acceptance test: `Popover.test.tsx › closes on Escape and restores focus`. (after: Popover opens anchored to its trigger and sets `aria-expanded`)
- [x] TextArea field renders a labelled textarea with the reference `.field-box` border states. Acceptance test: `TextArea.test.tsx › associates the label with the textarea`.
- [x] CommentBox counts characters against a 1000 limit. Acceptance test: `CommentBox.test.tsx › shows the length over the max as the user types`. (after: TextArea field renders a labelled textarea with the reference `.field-box` border states)
- [x] CommentBox keeps its submit button disabled until the text is non-blank. Acceptance test: `CommentBox.test.tsx › enables submit only for non-blank text`. (after: CommentBox counts characters against a 1000 limit)
- [x] BulkBar shows the selected count on the inverse surface as a labelled region. Acceptance test: `BulkBar.test.tsx › renders the count in a region named Selected rows`.
- [x] BulkBar renders its actions as ghost buttons on the inverse surface. Acceptance test: `BulkBar.test.tsx › calls an action's handler on click`. (after: BulkBar shows the selected count on the inverse surface as a labelled region)

## Grid fixes from the review

- [x] A selected row keeps its selected layer while pressed or focused. Acceptance test: `TradesTable.test.tsx › selected row is not overridden by the press layer`.
- [x] The header row uses the reference head tone. Acceptance test: `TradesTable.test.tsx › header cells use the subtle head tone`.
- [x] Only one row link is in the tab order at a time. Acceptance test: `TradesTable.test.tsx › only the active row link has tabindex 0`.
- [x] Arrow keys move focus between rows. Acceptance test: `TradesTable.test.tsx › ArrowDown and ArrowUp move focus to the next and previous row`. (after: Only one row link is in the tab order at a time)
- [x] A status group band collapses and expands its trades. Acceptance test: `TradesTable.test.tsx › band toggle hides the group's rows and sets aria-expanded`.
- [x] Clicking a column header sorts that group's rows. Acceptance test: `TradesTable.test.tsx › header click sorts rows and sets aria-sort`.

## Features

- [x] Each row has a checkbox that selects the trade. Acceptance test: `TradesTable.test.tsx › row checkbox toggles the trade in the selection`. (after: Checkbox renders the reference `.cb` box with checked, unchecked and disabled states)
- [x] Clicking a row checkbox does not open the trade. Acceptance test: `TradesTable.test.tsx › checkbox click does not call onOpenTrade`. (after: Each row has a checkbox that selects the trade)
- [x] The header checkbox selects every row in its group. Acceptance test: `TradesTable.test.tsx › header checkbox selects all rows in the group`. (after: Each row has a checkbox that selects the trade)
- [x] The header checkbox shows mixed when some of its group is selected. Acceptance test: `TradesTable.test.tsx › header checkbox is indeterminate on partial selection`. (after: The header checkbox selects every row in its group; Checkbox shows a mixed state when `indeterminate` is set)
- [x] The bulk bar appears with the count when one or more trades are selected. Acceptance test: `TradesWorkspace.test.tsx › bulk bar shows N trades selected`. (after: Each row has a checkbox that selects the trade; BulkBar shows the selected count on the inverse surface as a labelled region)
- [x] Clear in the bulk bar empties the selection. Acceptance test: `TradesWorkspace.test.tsx › Clear deselects all and hides the bulk bar`. (after: The bulk bar appears with the count when one or more trades are selected)
- [x] Select all in the bulk bar selects every listed trade. Acceptance test: `TradesWorkspace.test.tsx › Select all checks every visible row`. (after: The bulk bar appears with the count when one or more trades are selected)
- [x] Selection changes are announced to screen readers. Acceptance test: `TradesWorkspace.test.tsx › live region announces rows selected and selection cleared`. (after: The bulk bar appears with the count when one or more trades are selected)
- [x] The Latest comment column shows an Add a comment slot for each trade. Acceptance test: `TradesTable.test.tsx › renders an Add a comment button per row`. (after: InlineAdd shows a tertiary placeholder label that swaps its icon on hover and focus)
- [x] The comment slot opens a comment popover without opening the trade. Acceptance test: `TradesTable.test.tsx › comment slot opens the popover and not the drawer`. (after: The Latest comment column shows an Add a comment slot for each trade; Popover opens anchored to its trigger and sets `aria-expanded`; CommentBox keeps its submit button disabled until the text is non-blank)
- [x] Posting from the comment popover adds a note to the trade. Acceptance test: `TradesTable.test.tsx › Post sends the note and closes the popover`. (after: The comment slot opens a comment popover without opening the trade)
- [x] Add comment in the bulk bar posts one note to every selected trade. Acceptance test: `TradesWorkspace.test.tsx › bulk comment posts a note per selected trade`. (after: Posting from the comment popover adds a note to the trade; BulkBar renders its actions as ghost buttons on the inverse surface)
