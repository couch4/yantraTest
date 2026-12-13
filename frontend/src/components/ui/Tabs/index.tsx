"use client";

import { useRef, type KeyboardEvent } from "react";
import { MotionConfig, type Transition } from "motion/react";
import * as Tabs from "./Tabs.styles";
import type { TabsProps } from "./Tabs.types";

export type { TabItem, TabsProps } from "./Tabs.types";

const tabId = (prefix: string, id: string) => `${prefix}-tab-${id}`;
const panelId = (prefix: string, id: string) => `${prefix}-panel-${id}`;

/* --duration-slow / --easing-expressive (tokens.css:477, 483). */
const indicatorTransition: Transition = {
  duration: 0.24,
  ease: [0.4, 0.14, 0.3, 1],
};

/** Props for the element that shows the selected tab's content. */
export function tabPanelProps(idPrefix: string, id: string) {
  return {
    role: "tabpanel" as const,
    id: panelId(idPrefix, id),
    "aria-labelledby": tabId(idPrefix, id),
  };
}

/**
 * A row of tabs (WAI-ARIA tabs pattern). Arrow keys, Home and End move and
 * select; only the selected tab is in the tab order.
 */
function TabsComponent<Id extends string>({
  items,
  value,
  onChange,
  idPrefix,
  kind,
  edge,
  "aria-label": label,
}: TabsProps<Id>) {
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = items.filter((t) => !t.disabled);
    const at = enabled.findIndex((t) => t.id === value);
    let next = -1;
    if (e.key === "ArrowRight") next = (at + 1) % enabled.length;
    else if (e.key === "ArrowLeft") next = (at - 1 + enabled.length) % enabled.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = enabled.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const id = enabled[next].id;
    onChange(id);
    listRef.current
      ?.querySelector<HTMLButtonElement>(`#${CSS.escape(tabId(idPrefix, id))}`)
      ?.focus();
  };

  return (
    <MotionConfig reducedMotion="user" transition={indicatorTransition}>
    <Tabs.List
      ref={listRef}
      role="tablist"
      aria-label={label}
      data-kind={kind}
      data-edge={edge}
      onKeyDown={onKeyDown}
    >
      {items.map((t) => {
        const selected = t.id === value;
        return (
          <Tabs.Tab
            key={t.id}
            type="button"
            role="tab"
            id={tabId(idPrefix, t.id)}
            aria-selected={selected}
            aria-controls={selected ? panelId(idPrefix, t.id) : undefined}
            tabIndex={selected ? 0 : -1}
            disabled={t.disabled}
            onClick={() => onChange(t.id)}
          >
            {t.label}
            {selected && (
              <Tabs.Indicator
                layout="x"
                layoutId={`${idPrefix}-tab-indicator`}
                aria-hidden
              />
            )}
          </Tabs.Tab>
        );
      })}
    </Tabs.List>
    </MotionConfig>
  );
}

export { TabsComponent as Tabs };
