"use client";

import * as EmptyState from "./EmptyState.styles";
import type { EmptyStateProps } from "./EmptyState.types";

export type { EmptyStateAlign, EmptyStateProps, EmptyStateSize } from "./EmptyState.types";

function EmptyStateComponent({ title, description, size = "md", align = "center" }: EmptyStateProps) {
  return (
    <EmptyState.Root data-size={size} data-align={align}>
      {title ? <EmptyState.Heading>{title}</EmptyState.Heading> : null}
      {description ? <EmptyState.Text>{description}</EmptyState.Text> : null}
    </EmptyState.Root>
  );
}

export { EmptyStateComponent as EmptyState };
