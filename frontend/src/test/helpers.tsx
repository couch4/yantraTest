import type { ReactNode } from "react";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { ThemeProvider } from "styled-components";
import { render } from "@testing-library/react";
import { tradesApi } from "@/lib/api/tradesApi";
import uiReducer from "@/lib/slices/uiSlice";
import { theme } from "@/lib/theme";

function makeTestStore() {
  return configureStore({
    reducer: combineReducers({
      ui: uiReducer,
      [tradesApi.reducerPath]: tradesApi.reducer,
    }),
    middleware: (getDefault) => getDefault().concat(tradesApi.middleware),
  });
}

/**
 * The injected styled-components rules whose selector is one of `el`'s classes
 * followed by `suffix` (e.g. "::-webkit-scrollbar-thumb"), as declaration text.
 * jsdom has no computed style for pseudo-elements, so tests read the rule.
 */
export function ruleFor(el: Element, suffix: string): string {
  const css = Array.from(document.querySelectorAll("style"))
    .map((s) => s.textContent ?? "")
    .join("");
  const selectors = Array.from(el.classList).map((c) => `.${c}${suffix}`);
  const found: string[] = [];
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const list = m[1].split(",").map((s) => s.trim());
    if (list.some((s) => selectors.includes(s))) found.push(m[2]);
  }
  return found.join("");
}

export function renderWithProviders(ui: ReactNode) {
  const store = makeTestStore();
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>{ui}</ThemeProvider>
    </Provider>,
  );
}
