export const EMPTY_STATE_SIZES = ["sm", "md"] as const;
export type EmptyStateSize = (typeof EMPTY_STATE_SIZES)[number];

export const EMPTY_STATE_ALIGNS = ["center", "start"] as const;
export type EmptyStateAlign = (typeof EMPTY_STATE_ALIGNS)[number];

export type EmptyStateProps = {
  /** Bold first line. Leave out for a one-line state ("No events yet."). */
  title?: string;
  description?: string;
  size?: EmptyStateSize;
  /** `start` left-aligns it inside a module, as the event log does. */
  align?: EmptyStateAlign;
};
