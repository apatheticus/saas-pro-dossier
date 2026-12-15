/** One lane of a board inside a dark card: header with a count, then BoardCards. Put lanes in a flex row that scrolls sideways. */
export interface BoardLaneProps {
  title: string;
  count?: number;
  /** Cards not shown yet; renders a "Show N more" button */
  more?: number;
  onMore?: () => void;
  /** Text for the hatched placeholder when the lane has no cards */
  emptyLabel?: string;
  /** Lane width in px (default 240) */
  width?: number;
  /** BoardCards */
  children?: React.ReactNode;
}
export declare function BoardLane(props: BoardLaneProps): JSX.Element;
