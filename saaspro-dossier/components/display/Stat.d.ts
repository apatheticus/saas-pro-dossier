/** One KPI number with its small dim unit, an optional label above and change line. It has no card of its own: put it in a RaisedPanel, a DetailPanel or a Card. */
export interface StatProps {
  /** Dim label above the number */
  label?: string;
  /** Sets the label as an 11px caps overline */
  overline?: boolean;
  value: string | number;
  /** Small dim prefix, e.g. '$' */
  unit?: string;
  /** Small dim text after the number, e.g. '%' or 'of $50K' */
  suffix?: string;
  /** e.g. 12.5 or '+12.5%'. The sign turns the arrow */
  delta?: number | string;
  deltaLabel?: string;
  /** Whether the change is good news. Defaults to "up is good"; set true for a falling churn or refund rate */
  good?: boolean;
  /** Number size in px (28 to 44) */
  size?: number;
  /** Use on navy surfaces */
  dark?: boolean;
  /** Puts the change beside the number instead of under it */
  inline?: boolean;
}
export declare function Stat(props: StatProps): JSX.Element;
