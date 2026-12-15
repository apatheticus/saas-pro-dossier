/** Donut with center stat and dot legend. */
export interface DonutSegment {
  label: string;
  value: number;
  color?: string;
}
export interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
  stroke?: number;
  dark?: boolean;
  centerLabel?: string;
  centerValue?: string;
  legend?: boolean;
}
export declare function DonutChart(props: DonutChartProps): JSX.Element;
