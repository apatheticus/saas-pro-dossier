/** Card inside a BoardLane: title, one meta line, optional controls. */
export interface BoardCardProps {
  title: React.ReactNode;
  /** Label, date and a Badge; wraps */
  meta?: React.ReactNode;
  /** Controls row, e.g. a compact dark Select and an IconButton */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function BoardCard(props: BoardCardProps): JSX.Element;
