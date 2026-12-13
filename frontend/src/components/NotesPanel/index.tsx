"use client";

import { DrawerModule } from "../DrawerModule";
import { CommentBox, EmptyState, Frame, Icon } from "../ui";
import { useSubmitNoteMutation } from "@/lib/api/tradesApi";
import { formatDateTime } from "@/lib/format";
import { BREAK_STATUSES } from "@/lib/schemas";
import * as NotesPanel from "./NotesPanel.styles";
import type { NotesPanelProps } from "./NotesPanel.types";

export type { NotesPanelProps } from "./NotesPanel.types";

/** The API's limit on a note (src/models.py: max_length=500). */
const NOTE_MAX = 500;

/**
 * The drawer's Activity tab, as the reference's .event-log: a caption, the
 * comment box while the trade is in a break status, then the notes as event
 * rows (.resource-row, the note role).
 */
function NotesPanelComponent({ tradeId, status, notes }: NotesPanelProps) {
  const [submitNote, { isLoading, error }] = useSubmitNoteMutation();
  const canSubmit = BREAK_STATUSES.has(status);

  return (
    <DrawerModule
      heading="Event log"
      icon="list"
      meta={
        canSubmit ? undefined : "Comments can be added once this trade enters a break status."
      }
      bare
    >
      {canSubmit ? (
        <>
          <CommentBox
            label="Add a comment"
            showLabel
            submitLabel="Submit"
            placeholder="Write a comment on this trade"
            max={NOTE_MAX}
            busy={isLoading}
            onSubmit={(content) => submitNote({ tradeId, content }).unwrap()}
          />
          {error ? (
            <NotesPanel.Error role="alert">
              {"status" in error
                ? `Couldn't save the comment (${error.status}).`
                : "Couldn't save the comment. Please try again."}
            </NotesPanel.Error>
          ) : null}
        </>
      ) : null}

      {notes.length === 0 ? (
        <NotesPanel.None>
          <EmptyState size="sm" align="start" description="No events yet." />
        </NotesPanel.None>
      ) : (
        <NotesPanel.List>
          {notes.map((n) => (
            <li key={n.id}>
              <Frame inset="even" data-kind="note">
                <NotesPanel.Row>
                  <NotesPanel.Tile>
                    <Icon name="chatbubble" />
                  </NotesPanel.Tile>
                  <NotesPanel.Text>
                    <NotesPanel.Content>{n.content}</NotesPanel.Content>
                    <NotesPanel.Meta>
                      <time dateTime={n.created_at}>{formatDateTime(n.created_at)}</time>
                    </NotesPanel.Meta>
                  </NotesPanel.Text>
                </NotesPanel.Row>
              </Frame>
            </li>
          ))}
        </NotesPanel.List>
      )}
    </DrawerModule>
  );
}

export { NotesPanelComponent as NotesPanel };
