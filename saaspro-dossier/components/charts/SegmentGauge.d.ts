/** Ticked 270° dial gauge — segments light up in a staggered sweep on mount. */
export interface SegmentGaugeProps {
  value?: number;
  max?: number;
  size?: number;
  /** Number of tick segments */
  segments?: number;
  label?: string;
  unit?: string;
  /** Lit-tick color (CSS value) */
  color?: string;
}
export declare function SegmentGauge(props: SegmentGaugeProps): JSX.Element;
