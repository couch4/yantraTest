import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";
import "@/lib/ds/tokens.css";
import { ScrollArea } from ".";

const Content = () => (
  <div style={{ width: 900, padding: 12 }}>
    {Array.from({ length: 40 }, (_, i) => (
      <p key={i} style={{ margin: "0 0 8px" }}>
        Row {i + 1}: long enough content to overflow both axes of the scroll area.
      </p>
    ))}
  </div>
);

const meta = {
  title: "ui/ScrollArea",
  component: ScrollArea,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    style: { width: 420, height: 240 },
    children: <Content />,
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Scrolls both axes; the corner shows where the bars meet. */
export const Both: Story = {};

export const Vertical: Story = { args: { axis: "y" } };

export const Horizontal: Story = { args: { axis: "x" } };

/** One instance restyled through its custom properties. */
export const CustomStyled: Story = {
  args: {
    style: {
      width: 420,
      height: 240,
      "--scrollbar-size": "6px",
      "--scrollbar-thumb": "var(--fg-tertiary)",
      "--scrollbar-track": "var(--bg-default)",
    } as CSSProperties,
  },
};
