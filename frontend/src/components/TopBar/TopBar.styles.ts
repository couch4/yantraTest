import styled from "styled-components";
import Link from "next/link";

/*
 * .topbar (reference.html:1369-1373): three columns, the middle one the search.
 * 52px (--topbar-h) and 520px (--topbar-search-w) are reference literals with no
 * token in tokens.css.
 */
export const Root = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 520px) minmax(0, 1fr);
  align-items: center;
  gap: var(--space-16);
  flex: 0 0 auto;
  height: 52px;
  padding: 0 var(--space-16);
  background: var(--bg-default);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

/* .brand (reference.html:1374) */
export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-12);
`;

/* The link is the logo's hit area; the focus ring hugs it. */
export const BrandLink = styled(Link)`
  display: flex;
  border-radius: var(--radius-small);
  color: inherit;
  text-decoration: none;
`;

/* .brandlogo (reference.html:1377-1380) */
export const LogoMark = styled.svg`
  display: block;

  .lgink {
    fill: var(--fg-default);
  }
  .lgtop {
    stop-color: var(--mint-200); /* reference :root sets --brand-fill-top to var(--mint-200); tokens.css has no --brand-fill-top */
  }
  .lgbot {
    stop-color: var(--brand-fill);
  }
`;

/* .topright (reference.html:1381) */
export const End = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-12);
  margin-left: auto;
`;
