"use client";

import { Icon } from "../ui";
import * as DrawerModule from "./DrawerModule.styles";
import type { DrawerModuleProps } from "./DrawerModule.types";

export type { DrawerModuleProps } from "./DrawerModule.types";

/** One section of the drawer: a caption, an optional meta line, then a body. */
function DrawerModuleComponent({ heading, count, icon, meta, bare, children }: DrawerModuleProps) {
  return (
    <DrawerModule.Root>
      <DrawerModule.Caption>
        {icon ? <Icon name={icon} /> : null}
        {count !== undefined ? `${heading} · ${count}` : heading}
      </DrawerModule.Caption>
      {meta ? <DrawerModule.Meta>{meta}</DrawerModule.Meta> : null}
      {bare ? children : <DrawerModule.Body>{children}</DrawerModule.Body>}
    </DrawerModule.Root>
  );
}

export { DrawerModuleComponent as DrawerModule };
