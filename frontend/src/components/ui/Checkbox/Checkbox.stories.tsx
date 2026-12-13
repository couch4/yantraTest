import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { Checkbox } from ".";
import { CHECKBOX_SIZES } from "./Checkbox.types";

const meta = {
  title: "ui/Checkbox",
  component: Checkbox,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ padding: 16 }}>
        <Story />
      </div>
    ),
  ],
  args: { "aria-label": "Select row" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

export const Disabled: Story = { args: { disabled: true } };

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
};

/** Every size, unchecked and checked. */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      {[false, true].map((on) => (
        <div key={String(on)} style={{ display: "flex", gap: 8 }}>
          {CHECKBOX_SIZES.map((size) => (
            <Checkbox
              key={size}
              size={size}
              defaultChecked={on}
              aria-label={`${size} ${on ? "checked" : "unchecked"}`}
            />
          ))}
        </div>
      ))}
    </div>
  ),
};
