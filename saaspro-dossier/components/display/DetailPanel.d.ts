/** Raised navy panel that shows the selected ListRow in full. Lives inside a dark card, beside the list. */
export interface DetailPanelProps {
  /** Small caps label, e.g. "Opportunity" */
  overline?: string;
  title?: React.ReactNode;
  /** Badge and a short line under the title */
  meta?: React.ReactNode;
  /** Bottom strip: a note on the left, buttons on the right */
  footer?: React.ReactNode;
  /** Stick while the list scrolls; pass a number for the top offset in px (default 84) */
  sticky?: boolean | number;
  /** Usually a grid of Tiles, then SegmentBars */
  children?: React.ReactNode;
}
export declare function DetailPanel(props: DetailPanelProps): JSX.Element;
