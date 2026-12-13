"use client";

import type { TradeStatus } from "@/lib/schemas";
import * as Badge from "./Badge.styles";
import type { BadgeProps, BadgeTone } from "./Badge.types";

export type { BadgeProps, BadgeTone, BadgeVariant } from "./Badge.types";

function BadgeComponent({
  tone = "neutral",
  variant = "subtle",
  children,
}: BadgeProps) {
  return (
    <Badge.Root data-tone={tone} data-variant={variant}>
      <Badge.Label>{children}</Badge.Label>
    </Badge.Root>
  );
}

export function statusTone(status: TradeStatus): BadgeTone {
  switch (status) {
    case "dispute":
      return "warn";
    case "submitted":
      return "neutral";
    case "confirmed":
      return "success";
    case "deleted":
      return "muted";
    case "error":
      return "danger";
  }
}

export { BadgeComponent as Badge };
