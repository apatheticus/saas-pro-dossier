/** Horizontal zone gauge — colored bands with a needle that slides to the value on mount. */
export interface LinearGaugeZone { to: number; color: string; text?: string; }
export interface LinearGaugeProps {
  value?: number;
  max?: number;
  label?: string;
  unit?: string;
  height?: number;
  /** Cumulative zone bands, e.g. [{to:50,color:red},{to:80,color:amber},{to:100,color:green}] */
  zones?: LinearGaugeZone[];
}
export declare function LinearGauge(props: LinearGaugeProps): JSX.Element;
