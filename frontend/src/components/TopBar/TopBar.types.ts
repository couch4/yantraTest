export type TopBarProps = {
  /** Whether the assistant is open; drives the pressed state of the Ask button. */
  assistantOpen: boolean;
  onToggleAssistant: () => void;
  /** Unread notifications. The badge is hidden at 0. */
  notificationCount?: number;
};
