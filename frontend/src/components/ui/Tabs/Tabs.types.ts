export type TabItem<Id extends string = string> = {
  id: Id;
  label: string;
  disabled?: boolean;
};

export type TabsProps<Id extends string = string> = {
  items: readonly TabItem<Id>[];
  value: Id;
  onChange: (id: Id) => void;
  /** Accessible name for the tab list. */
  "aria-label": string;
  /** Prefix for the tab and panel ids; pair panels up with `tabPanelProps`. */
  idPrefix: string;
  /** `bar` adds the padded, ruled strip the drawer uses. */
  kind?: "bar";
  /** With `bar`: no side padding, for containers that already pad. */
  edge?: "flush";
};
