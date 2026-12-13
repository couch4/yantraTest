"use client";

import {
  STATUS_ATTENTION,
  STATUS_LABEL,
  STATUS_ORDER,
} from "@/lib/tradeStatus";
import * as StatusBand from "./StatusBand.styles";
import type { StatusBandProps } from "./StatusBand.types";

export type { StatusBandProps } from "./StatusBand.types";

function StatusBandComponent({ name, counts, selected, onToggle }: StatusBandProps) {
  const total = counts
    ? STATUS_ORDER.reduce((sum, s) => sum + counts[s], 0)
    : undefined;

  return (
    <StatusBand.Band>
      <StatusBand.Row>
        <StatusBand.Name>{name}</StatusBand.Name>
        <StatusBand.Stats role="group" aria-label="Filter by status">
          {STATUS_ORDER.map((s) => {
            const attention = STATUS_ATTENTION[s];
            return (
              <StatusBand.Token
                key={s}
                type="button"
                data-color={attention === "plain" ? undefined : attention}
                aria-pressed={selected.includes(s)}
                onClick={() => onToggle(s)}
              >
                {STATUS_LABEL[s]}
                <b>{counts ? counts[s] : "–"}</b>
              </StatusBand.Token>
            );
          })}
        </StatusBand.Stats>
        <StatusBand.Count>
          <b>{total ?? "–"}</b> trades
        </StatusBand.Count>
      </StatusBand.Row>
    </StatusBand.Band>
  );
}

export { StatusBandComponent as StatusBand };
