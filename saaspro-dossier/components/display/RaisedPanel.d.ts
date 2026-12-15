/** Plain raised navy panel inside a dark card: navy-800, 18px radius, no shadow. Holds a chart, a Stat, Tiles or SegmentBars. */
export interface RaisedPanelProps {
  /** 14px/700 title shown top-left */
  title?: string;
  /** Node shown top-right, e.g. a dark IconButton */
  action?: React.ReactNode;
  padding?: number;
  children?: React.ReactNode;
}
export declare function RaisedPanel(props: RaisedPanelProps): JSX.Element;
