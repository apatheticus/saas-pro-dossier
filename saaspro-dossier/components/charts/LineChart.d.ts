/** Area line chart with draw-in animation and optional highlight tooltip. */
export interface LineChartProps {
  data: number[];
  labels?: string[];
  width?: number;
  height?: number;
  color?: string;
  /** Dark-card styling for gridlines/labels */
  dark?: boolean;
  yFormat?: (v: number) => string;
  /** Index of point to highlight with dot + value tag */
  highlight?: number;
}
export declare function LineChart(props: LineChartProps): JSX.Element;
