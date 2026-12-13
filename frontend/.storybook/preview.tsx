import { definePreview } from "@storybook/nextjs-vite";
import a11y from "@storybook/addon-a11y";
import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "../src/lib/globalStyle";
import { theme } from "../src/lib/theme";
import "../src/lib/ds/tokens.css";

export default definePreview({
  addons: [a11y()],
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
