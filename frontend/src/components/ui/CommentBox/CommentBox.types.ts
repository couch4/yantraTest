export type CommentBoxProps = {
  /**
   * Called with the trimmed text when the user submits. Return a promise to keep
   * the text until it resolves; a rejected promise leaves the text in place.
   */
  onSubmit: (text: string) => void | Promise<unknown>;
  /** Character limit. The count turns to the danger tone over it. */
  max?: number;
  submitLabel?: string;
  placeholder?: string;
  /** The field's accessible name. */
  label?: string;
  /** Shows the label above the field (.field-label), as the reference's comment box does. */
  showLabel?: boolean;
  /** Disables submit while a save is in flight. */
  busy?: boolean;
};
