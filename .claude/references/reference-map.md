# Reading design/reference.html

The reference is one self-contained HTML file: inline `<style>` with the token blocks and about 600 component rules, plus scripts that render the Arch prototype. It opens in `data-theme="light"`, which is the target theme. Its data and product logic are out of scope.

## Blotter → reference counterparts

| Blotter | Reference |
|---|---|
| Trades list `/trades` | **Lattice** (left rail): click a group such as Cleared to expand its trades |
| Trade detail `/trades/[id]` | The drawer that opens on a Lattice trade |
| Emails on a trade | **Trade support inbox**: click a row, then the drawer's **Email thread** tab |
| Assistant drawer | **Chat** |
| Page headings and overall feel | **Home** |

Sections that show "Not yet implemented" are out of scope.

## Getting values

1. **Static rules** (fast, exact): the CSS is plain text. Find a component's rules by class:
   ```bash
   grep -nE '^\s*\.badge([ .:{\[>]|$)' design/reference.html   # base rule and variants
   grep -n 'data-tone=' design/reference.html                     # variant attributes
   ```
   Useful classes: `.button`, `.badge`, `.segmented-control-item`, `.table`, `.drawer*`, `.drawer-module*`, `.email-*`, `.composer*`, `.comment-box*`, `.empty-state*`, `.loader`, `.collapsible-*`, `.dropdown-menu*`, `.toast`, `.avatar*`. Look up each `var(--x)` in `frontend/src/lib/ds/tokens.css` (the light block starts at `[data-theme="light"]`).
2. **Rendered values** (boxes, computed type, which rule wins): the rendered page is needed. Use Claude in Chrome or the built-in browser if one is connected, open `file://<repo>/design/reference.html`, go to the counterpart and read `getComputedStyle` / `getBoundingClientRect` on the element. With no browser tool, ask the user to read the values in DevTools; never estimate them from a screenshot.
3. **Behaviour** (hover, focus, keyboard, open/close motion, loading): it only shows up in the browser. Tab through the counterpart, hover it, and open and close it. Record the durations and easings the rules use (grep `transition`, `animation`, `@keyframes`).

The global rules (`:focus-visible`, `prefers-reduced-motion`, body type) sit at about lines 620–720. Read them once per session.

## Recording a redline

For each part being built or audited, keep a small table in the conversation (not in `docs/`):

| part | property | reference | build | token | `path:line` |
|---|---|---|---|---|---|

A blank token cell means the value is a gap: the system has no token for it.
