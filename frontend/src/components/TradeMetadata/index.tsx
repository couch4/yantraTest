"use client";

import { DrawerModule } from "../DrawerModule";
import { Badge, statusTone, Icon } from "../ui";
import { formatDate } from "@/lib/format";
import * as TradeMetadata from "./TradeMetadata.styles";
import type { TradeHeaderProps, TradeMetadataProps } from "./TradeMetadata.types";

export type { TradeHeaderProps, TradeMetadataProps } from "./TradeMetadata.types";

/** The drawer header: id, title and the status tag on the left; actions on the right. */
export function TradeHeader({ trade, actions, titleId }: TradeHeaderProps) {
  return (
    <TradeMetadata.Header>
      <TradeMetadata.Main>
        <TradeMetadata.Id>{trade.trade_id}</TradeMetadata.Id>
        <TradeMetadata.Title id={titleId} tabIndex={-1}>
          {trade.counterparty_name}
        </TradeMetadata.Title>
        <TradeMetadata.Tags>
          <Badge tone={statusTone(trade.status)}>{trade.status}</Badge>
        </TradeMetadata.Tags>
      </TradeMetadata.Main>
      {actions ? <TradeMetadata.End>{actions}</TradeMetadata.End> : null}
    </TradeMetadata.Header>
  );
}

type DetailRow = { field: string; value: string; numeric?: boolean };

function detailRows(trade: TradeMetadataProps["trade"]): DetailRow[] {
  return [
    { field: "Product", value: trade.product_type },
    {
      field: "Notional amount",
      value: trade.notional_amount.toLocaleString("en-US"),
      numeric: true,
    },
    { field: "Notional currency", value: trade.currency_code },
    { field: "Trade date", value: formatDate(trade.trade_date), numeric: true },
    { field: "Maturity date", value: formatDate(trade.maturity_date), numeric: true },
  ];
}

/**
 * The "Details" module: our booked values in the reference's framed drawer
 * table (Field / Value). The API has no counterparty side, so there is no
 * comparison column.
 */
export function TradeDetails({ trade }: { trade: TradeMetadataProps["trade"] }) {
  const rows = detailRows(trade);
  return (
    <DrawerModule heading="Details" meta={`${rows.length} fields`}>
      <TradeMetadata.TableFrame>
        <TradeMetadata.Table>
          <thead>
            <tr>
              <th scope="col" data-kind="glyph">
                <TradeMetadata.VisuallyHidden>State</TradeMetadata.VisuallyHidden>
              </th>
              <th scope="col">Field</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.field} data-mark="muted">
                <td data-kind="glyph" data-mark="success">
                  <Icon name="check" />
                </td>
                <th scope="row">{row.field}</th>
                <td data-numeric={row.numeric || undefined}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </TradeMetadata.Table>
      </TradeMetadata.TableFrame>
    </DrawerModule>
  );
}

function TradeMetadataComponent({ trade, actions }: TradeMetadataProps) {
  return (
    <TradeMetadata.Wrap>
      <TradeHeader trade={trade} actions={actions} />
      <TradeDetails trade={trade} />
    </TradeMetadata.Wrap>
  );
}

export { TradeMetadataComponent as TradeMetadata };
