/** Grouped KPI panel: several numbers in one card, with an optional footer row (usually SegmentBars). Replaces a row of StatCards in v2. */
export interface KpiItem {
  label: string;
  value: string | number;
  /** Small dim prefix, e.g. '$' */
  unit?: string;
  /** Small dim text after the number, e.g. 'at a gate' */
  suffix?: string;
  /** Helper line under the number */
  sub?: string;
  /** Colors the helper line; pair it with wording, never color alone */
  tone?: 'success' | 'warning' | 'danger';
  /** e.g. 12.5 or '+12.5%' — sign controls color */
  delta?: number | string;
  deltaLabel?: string;
  /** 15px icon shown in a soft tile above the label */
  icon?: React.ReactNode;
  color?: 'brand' | 'green' | 'orange' | 'purple' | 'coral' | 'neutral';
}
export interface KpiPanelProps {
  items: KpiItem[];
  /** Defaults to one column per item; use 2 for a 2x2 block */
  columns?: number;
  dark?: boolean;
  /** Number size in px (28 to 36) */
  valueSize?: number;
  padding?: number;
  /** Footer under a hairline, e.g. a grid of SegmentBars */
  children?: React.ReactNode;
}
export declare function KpiPanel(props: KpiPanelProps): JSX.Element;
