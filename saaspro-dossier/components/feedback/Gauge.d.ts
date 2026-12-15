/** 270° dial gauge; auto red/amber/green zones by value. */
export interface GaugeProps {
  value?: number;
  max?: number;
  size?: number;
  stroke?: number;
  label?: string;
  unit?: string;
  /** Override zone color */
  color?: string;
}
export declare function Gauge(props: GaugeProps): JSX.Element;
