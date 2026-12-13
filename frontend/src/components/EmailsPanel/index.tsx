"use client";

import { useState } from "react";
import { DrawerModule } from "../DrawerModule";
import { EmptyState, Frame } from "../ui";
import { formatDateTime } from "@/lib/format";
import * as EmailsPanel from "./EmailsPanel.styles";
import type { EmailCardProps, EmailsPanelProps } from "./EmailsPanel.types";

export type { EmailCardProps, EmailsPanelProps } from "./EmailsPanel.types";

const names = (people: { name: string }[]) => people.map((p) => p.name).join(", ");

/**
 * One email as the reference's card .message-card-email: a loose .frame whose
 * head (sender, address · time) folds the subject, recipients and body away, so
 * a shut card is the height of its collapsible trigger.
 */
export function EmailCard({ email }: EmailCardProps) {
  const [open, setOpen] = useState(true);
  const { from_name, from_address, to, cc, subject, body, sent_at } = email;

  return (
    <Frame
      data-kind="email"
      inset="loose"
      foldable
      open={open}
      onOpenChange={setOpen}
      head={
        <EmailsPanel.EmailCardFrom>
          <EmailsPanel.EmailCardSender>{from_name}</EmailsPanel.EmailCardSender>
          <EmailsPanel.EmailCardAddress>
            {from_address}
            {sent_at ? (
              <>
                <EmailsPanel.EmailCardSeparator aria-hidden="true">·</EmailsPanel.EmailCardSeparator>
                <time dateTime={sent_at}>{formatDateTime(sent_at)}</time>
              </>
            ) : null}
          </EmailsPanel.EmailCardAddress>
        </EmailsPanel.EmailCardFrom>
      }
    >
      {subject ? <EmailsPanel.EmailCardSubject>{subject}</EmailsPanel.EmailCardSubject> : null}
      <EmailsPanel.EmailCardRecipients>
        <dt>To</dt>
        <dd>{to.length > 0 ? names(to) : "—"}</dd>
        {cc.length > 0 ? (
          <>
            <dt>Cc</dt>
            <dd>{names(cc)}</dd>
          </>
        ) : null}
      </EmailsPanel.EmailCardRecipients>
      {body ? <EmailsPanel.EmailCardBody>{body}</EmailsPanel.EmailCardBody> : null}
    </Frame>
  );
}

/** The drawer's Emails tab: one module holding the thread, in API order. */
function EmailsPanelComponent({ emails }: EmailsPanelProps) {
  return (
    <DrawerModule heading="Emails" count={emails.length}>
      {emails.length === 0 ? (
        <EmptyState
          size="sm"
          align="start"
          title="No emails on this trade"
          description="Emails from the counterparty will appear here once received."
        />
      ) : (
        <EmailsPanel.Thread>
          {emails.map((email) => (
            <li key={email.id}>
              <EmailCard email={email} />
            </li>
          ))}
        </EmailsPanel.Thread>
      )}
    </DrawerModule>
  );
}

export { EmailsPanelComponent as EmailsPanel };
