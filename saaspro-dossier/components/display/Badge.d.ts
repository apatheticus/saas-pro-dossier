/** Status badge ("Completed", "Pending") — soft bg, strong text. */
export interface BadgeProps {
  status?: 'success' | 'warning' | 'danger' | 'info' | 'brand' | 'neutral';
  /** Leading status dot */
  dot?: boolean;
  children?: React.ReactNode;
}
export declare function Badge(props: BadgeProps): JSX.Element;
