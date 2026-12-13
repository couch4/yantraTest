import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Icon, ICON_PATHS, type IconName } from ".";

const meta = {
  title: "ui/Icon",
  component: Icon,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16, background: "var(--bg-default)" }}>
        <Story />
      </div>
    ),
  ],
  args: { name: "bell" },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};

/** Every glyph in the set, at the default 16px. */
export const All: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))",
        gap: "var(--space-8)",
        color: "var(--fg-secondary)",
        fontSize: "var(--text-meta)",
      }}
    >
      {(Object.keys(ICON_PATHS) as IconName[]).map((n) => (
        <div key={n} style={{ display: "flex", alignItems: "center", gap: "var(--space-8)" }}>
          <Icon name={n} />
          <span>{n}</span>
        </div>
      ))}
    </div>
  ),
};
