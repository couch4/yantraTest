"use client";

import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { toggleAssistant } from "@/lib/slices/uiSlice";
import { TopBar } from "./TopBar";
import { AssistantDrawer } from "./AssistantDrawer";

/* .app (reference.html:1366): the viewport, top bar over a full-bleed work area. */
const App = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`;

/* .grid's slot: fills what the top bar leaves, and scrolls inside, never the page. */
const Main = styled.main`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`;

export function AppShell({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.assistantOpen);
  return (
    <App>
      <TopBar
        assistantOpen={open}
        onToggleAssistant={() => dispatch(toggleAssistant())}
      />
      <Main>{children}</Main>
      <AssistantDrawer />
    </App>
  );
}
