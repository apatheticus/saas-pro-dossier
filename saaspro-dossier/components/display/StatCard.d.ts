/**
 * KPI card: label, big number, delta chip.
 * @startingPoint section="Display" subtitle="KPI number with delta vs period" viewport="700x200"
 */
export interface StatCardProps {
  label: string;
  value: string | number;
  /** e.g. 12.5 or '+12.5%' — sign controls color */
  delta?: number | string;
  deltaLabel?: string;
  color?: 'brand' | 'coral' | 'green' | 'orange' | 'purple';
  icon?: React.ReactNode;
  /** Optional footer (e.g. Sparkline) */
  children?: React.ReactNode;
}
export declare function StatCard(props: StatCardProps): JSX.Element;
