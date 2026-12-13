"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { IconButton } from "../IconButton";
import { Keycap } from "../Keycap";
import * as SearchField from "./SearchField.styles";
import type { SearchFieldProps } from "./SearchField.types";

export type { SearchFieldProps, SearchFieldSize } from "./SearchField.types";

function SearchFieldComponent({
  size = "md",
  value,
  onValueChange,
  fill,
  shortcut,
  hotkey,
  ref,
  ...rest
}: SearchFieldProps) {
  const [own, setOwn] = useState("");
  const current = value ?? own;
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === hotkey.toLowerCase()) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [hotkey]);

  const set = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <SearchField.Root data-fill={fill ? "" : undefined}>
      <SearchField.Glyph>
        <Icon name="search" />
      </SearchField.Glyph>
      <SearchField.Input
        {...rest}
        type="text"
        data-size={size}
        value={current}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && current) {
            e.preventDefault();
            set("");
          }
          rest.onKeyDown?.(e);
        }}
        ref={(node) => {
          inputRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
      />
      {shortcut && !current ? (
        <SearchField.Shortcut>
          <Keycap size={size === "sm" ? "sm" : "md"}>{shortcut}</Keycap>
        </SearchField.Shortcut>
      ) : null}
      {current ? (
        <SearchField.Clear>
          <IconButton
            icon="xmark"
            size="sm"
            aria-label="Clear search"
            onClick={() => {
              set("");
              inputRef.current?.focus();
            }}
          />
        </SearchField.Clear>
      ) : null}
    </SearchField.Root>
  );
}

export { SearchFieldComponent as SearchField };
