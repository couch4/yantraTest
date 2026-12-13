import styled from "styled-components";

/*
 * A scroll container with the system's custom scrollbar: subtle track,
 * strong-border thumb inset by a track-coloured rule. Reference:
 * `.center::-webkit-scrollbar*` (design/reference.html:2110-2115).
 * `scrollbar-color` covers Firefox.
 *
 * The look is driven by local custom properties so a consumer can restyle one
 * instance without forking the primitive:
 *   --scrollbar-size   bar thickness (reference raw 10px)
 *   --scrollbar-thumb  thumb colour
 *   --scrollbar-track  track colour (also the thumb's inset rule and the corner)
 */
export const Root = styled.div`
  min-width: 0;
  min-height: 0;
  overflow: auto;

  /* Firefox only: in Chromium 121+ this would override the ::-webkit rules */
  @supports not selector(::-webkit-scrollbar) {
    scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
  }

  &[data-axis="x"] {
    overflow-x: auto;
    overflow-y: hidden;
  }
  &[data-axis="y"] {
    overflow-x: hidden;
    overflow-y: auto;
  }

  &::-webkit-scrollbar {
    width: var(--scrollbar-size);
    height: var(--scrollbar-size);
  }
  &::-webkit-scrollbar-track {
    background: var(--scrollbar-track);
    width: var(--scrolltrack-size);
  }
  &::-webkit-scrollbar-track:vertical {
    border-left: var(--border-width-hairline) solid
      var(--scrollbar-track-border);
  }
  &::-webkit-scrollbar-track:horizontal {
    border-top: var(--border-width-hairline) solid var(--scrollbar-track-border);
  }
  &::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: var(--radius-mark);
    corner-shape: var(--corner-shape-round);
    border: var(--border-width-rule) solid var(--scrollbar-track);
  }
  /* Inferred: the reference never shows both bars, so it has no corner rule. */
  &::-webkit-scrollbar-corner {
    background: var(--scrollbar-track);
  }
`;
