"use client";

import { AvatarButton } from "../ui/AvatarButton";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { SearchField } from "../ui/SearchField";
import { Logo } from "./Logo";
import * as TopBar from "./TopBar.styles";
import type { TopBarProps } from "./TopBar.types";

export type { TopBarProps } from "./TopBar.types";

function TopBarComponent({
  assistantOpen,
  onToggleAssistant,
  notificationCount = 0,
}: TopBarProps) {
  return (
    <TopBar.Root>
      <TopBar.Brand>
        <TopBar.BrandLink href="/trades" aria-label="Arch, trades">
          <Logo />
        </TopBar.BrandLink>
      </TopBar.Brand>

      <SearchField
        fill
        size="lg"
        aria-label="Search"
        placeholder="Search, jump to, or ask Arch"
        shortcut="⌘K"
        hotkey="k"
      />

      <TopBar.End>
        <IconButton
          icon="bell"
          size="lg"
          aria-label="Notifications"
          aria-haspopup="menu"
          count={notificationCount}
        />
        <Button
          tone="primary"
          size="lg"
          icon="chatbubbleempty"
          aria-pressed={assistantOpen}
          onClick={onToggleAssistant}
        >
          Ask Arch Agent
        </Button>
        <AvatarButton
          size="lg"
          aria-label="Account"
          avatar={{ color: "info", icon: "user" }}
        />
      </TopBar.End>
    </TopBar.Root>
  );
}

export { TopBarComponent as TopBar };
