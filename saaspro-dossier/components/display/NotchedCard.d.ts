/** Data card with a notched tab cutout in its top edge. The v2 home for lists, tables and boards. */
export interface NotchedTab {
  label: string;
  /** Defaults to the label */
  value?: string;
  /** Count chip after the label */
  count?: number | string;
  icon?: React.ReactNode;
}
export interface NotchedCardProps {
  /** Filter or view tabs shown in the notch (2 to 4) */
  tabs?: Array<string | NotchedTab>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Shown top-left, beside the notch; keep it short */
  title?: string;
  /** Node shown top-right */
  action?: React.ReactNode;
  /** Where the notch starts, from the card's left edge (px or CSS length). Keep it clear of the title */
  notchX?: number | string;
  /** Must equal the flat color behind the card, or the notch shows as a patch */
  notchBg?: string;
  /** Navy by default; the notch is designed for the navy card */
  dark?: boolean;
  padding?: number;
  children?: React.ReactNode;
}
export declare function NotchedCard(props: NotchedCardProps): JSX.Element;
