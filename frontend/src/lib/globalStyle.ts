"use client";

import { createGlobalStyle } from "styled-components";

/*
 * Base rules from design/reference.html (the "global rules" block, ~lines 693-722).
 * Values are copied, not rounded.
 */
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }

  html, body {
    height: 100%;
  }

  body {
    margin: 0;
    background: var(--bg-sunken);
    color: var(--fg-default);
    font-family: var(--family-sans);
    font-size: var(--text-body);
    line-height: var(--text-body-line-height);
    font-weight: var(--text-body-weight);
    -webkit-font-smoothing: antialiased;
    overflow: hidden;
  }

  button {
    font: inherit;
    color: inherit;
  }

  h1, h2 {
    margin: 0;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
  }

  b {
    font-weight: var(--weight-semibold);
  }

  :focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }

  /* Text fields signal focus with their border; the ring is for everything else. */
  :where(input:not([type="checkbox"], [type="radio"]), textarea, [contenteditable="true"]):focus-visible {
    box-shadow: none;
  }

  @media (forced-colors: active) {
    :focus-visible {
      outline: var(--border-width-rule) solid CanvasText;
      outline-offset: var(--space-2);
    }
  }

  :where(*) {
    corner-shape: var(--corner-shape-smooth);
  }
  :where(*)::before, :where(*)::after {
    corner-shape: inherit;
  }
`;
