/** Vertical bar chart; bars grow in staggered, max bar emphasized. */
export interface BarChartProps {
  data: number[];
  labels?: string[];
  width?: number;
  height?: number;
  color?: string;
  dark?: boolean;
  rounded?: number;
  highlightMax?: boolean;
}
export declare function BarChart(props: BarChartProps): JSX.Element;
