# Audit

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Part 1: your review of the trades list migration (`/trades`) against the design reference.

## 1a. Component review

The page title, status filter, trades table, status badges and base styles. Write it the way you'd leave comments on a pull request, in your own words. For each issue, it helps to cover:

- where it is
- what you expected from the system, and what the build does instead
- how you found it, if it wasn't on the static screen
- how much it matters: would you block the merge, ticket it as a follow-up, or call it a nit?
- what you did about it: fixed it, deferred it, or would raise it with design

Quote values where you can (px, hex, token names, ms). Group and order the issues however makes sense to you. A few sentences each is plenty.

Global;

- Would separate concerns (styles, types, TSX markup), though still colocated under a [ComponentName] folder/directory.
- keyboard focus doesn't use --focus-ring

Page title;

- doesn't exist in the design reference
- Would create a PageTitle component for this (if it is actually needed)
- Hopefully derive the text dynamically from CMS data
- also use dynamic page title to set page meta title
- Would more broadly create a Text base component that tied into our design system to render all text - not raw vanilla tags, but still render semantically.

Status Filter;

- Statuses don't match reference
- Statuses are hardcoded
- Unselected filters drop to 0 when another is selected
- Statuses don't toggle. They're selected...added to a list above it, which is only cleared from this element that doesn't yet exist.
- new design system not being utilised
- I'd question whether it could be more generic (aka Filter), if we were to reuse this component to potentially filter _other_ things. Otherwise there's also potentially little reason to pipe onChange up through the props.

Trades Table;

- Entries are obviously not grouped by status
- Missing fields
- Missing icons
- Link needs to come from the row, not the Trade ID
- Status styling is incorrect
- Would look into virtualisation via AG Grid or Tanstack Virtual.
- I would also consider using custom horizontal scrollbars and possibly docking the first column.

Status Badge;

- A bunch of mismatched or missing styles (border-radius, tint/tone, border, max-width, letter-spacing, etc )

## 1b. Closing the gap

A few paragraphs: what you'd change next to make the page feel like it belongs in Arch, in what order and why, what's missing from the system to get there, and what you'd ask design before starting.

## The system itself

Anything where the system looks wrong, inconsistent, or says nothing about something the product needs.

-
