/** Compact pill row for lists inside a card: title, optional subtitle and leading tile, then aligned cells. 40px high with a 4px gap. */
export interface ListRowProps {
  title: React.ReactNode;
  /** One dim line under the title; truncates */
  subtitle?: React.ReactNode;
  /** 26px IconTile or avatar before the title */
  leading?: React.ReactNode;
  /** Grid tracks for the cells after the title, e.g. "104px 108px". Give every row and the header the same value */
  columns?: string;
  /** Brand fill; this row is open in the DetailPanel */
  selected?: boolean;
  /** For a row that opens in place: true while its DetailPanel is shown right under it. Sets aria-expanded; pair it with `selected` */
  expanded?: boolean;
  /** Renders the overline header row instead of a data row */
  header?: boolean;
  /** Navy rows (default) or light rows for a light card */
  dark?: boolean;
  /** Lines of title before it is cut (default 2) */
  clamp?: number;
  /** Makes the row a button (Enter and Space work) */
  onClick?: (e: any) => void;
  /** One node per track in `columns` */
  children?: React.ReactNode;
}
export declare function ListRow(props: ListRowProps): JSX.Element;
