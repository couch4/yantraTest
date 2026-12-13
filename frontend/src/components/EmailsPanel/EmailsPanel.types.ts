import type { Email } from "@/lib/schemas";

export type EmailsPanelProps = {
  /** Shown in API order, each card open. */
  emails: Email[];
};

export type EmailCardProps = {
  email: Email;
};
