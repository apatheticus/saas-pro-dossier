/** Circular progress ring with centered percentage. */
export interface ProgressRingProps {
  value?: number;
  max?: number;
  size?: number;
  stroke?: number;
  /** Stroke color (CSS value) */
  color?: string;
  track?: string;
  label?: string;
  children?: React.ReactNode;
}
export declare function ProgressRing(props: ProgressRingProps): JSX.Element;
