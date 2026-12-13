---
name: ui-perf
description: Find what makes a blotter screen slow or janky and prove it with a measurement before and after a fix. Use when the UI feels slow, janky or laggy, on re-render questions, or when choosing a performance fix.
argument-hint: "[route or interaction]"
---

# UI performance

Every claim ends on a **number**: before, after, and how it was measured. A fix without a before-number is a guess.

## 1. Suspects (read the code first)

Scan the route's components for these, and note each suspect with its `path:line`:

- Re-renders: selectors returning new objects or arrays (`useSelector(s => s.x.filter(...))`), inline objects or functions passed to memoised children, context or store values that change on every keystroke, and `redux-persist` writing on every change.
- styled-components churn: interpolations that vary per row or per frame (each distinct result injects a new class), and `styled()` declared inside a render function.
- Lists: large tables rendered without windowing, unstable `key`s, sorting or filtering repeated every render without `useMemo`.
- Layout: reads after writes (`offsetHeight` in a loop), animating `height`/`top`/`width`, and content that loads without reserved space (CLS).
- Data: RTK Query polling or refetch-on-focus storms, and WebSocket messages (`lib/ws.ts`) dispatched per token without batching.

## 2. Measure

Run the app (`cd frontend && npm run dev`, backend on :8000). Use whatever is available, in this order of preference:

- A connected browser tool: a Performance trace of the interaction (long tasks, layout/recalc counts), and the count of `<style>` rules before and after (`document.styleSheets` lengths) for styled-components churn.
- React DevTools Profiler (ask the user): commit count and duration for the interaction, and "why did this render".
- No browser: add a temporary `console.count` / `performance.mark` in the suspect component, give the user the exact steps to run, and remove the instrumentation afterwards.

## 3. Report

| suspect | `path:line` | measurement method | before | after (if fixed) |
|---|---|---|---|---|

Fix only what the user picks. Keep behaviour unchanged, and re-run `npm run typecheck && npm run test`.
