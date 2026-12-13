import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/lib/ds/tokens.css";
import { DrawerModule } from ".";

const meta = {
  title: "components/DrawerModule",
  component: DrawerModule,
  decorators: [
    (Story) => (
      <div data-theme="light" style={{ width: 450 }}>
        <Story />
      </div>
    ),
  ],
  args: { heading: "Details", children: "Module body" },
} satisfies Meta<typeof DrawerModule>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Caption with a count, as "Emails · 4". */
export const WithCount: Story = { args: { heading: "Emails", count: 4 } };

/** Caption with a glyph, as the event log. */
export const WithIcon: Story = { args: { heading: "Event log", icon: "list" } };

export const WithMeta: Story = { args: { meta: "1 of 7 fields differ" } };

/** Two modules stacked: the divider sits between them, none after the last. */
export const Stacked: Story = {
  render: (args) => (
    <>
      <DrawerModule {...args} heading="First" />
      <DrawerModule {...args} heading="Second" />
    </>
  ),
};
