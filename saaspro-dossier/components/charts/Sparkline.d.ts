/** Tiny trend line with a flat tinted area and end dot; the area fades inside `data-gradients`. */
export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: boolean;
  animate?: boolean;
}
export declare function Sparkline(props: SparklineProps): JSX.Element | null;
