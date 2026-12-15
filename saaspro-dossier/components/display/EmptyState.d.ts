/** Empty/zero state with floating icon and optional CTA. */
export interface EmptyStateProps {
  title?: string;
  message?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}
export declare function EmptyState(props: EmptyStateProps): JSX.Element;
