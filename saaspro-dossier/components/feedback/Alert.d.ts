/** Inline alert band with icon; soft semantic backgrounds. */
export interface AlertProps {
  status?: 'success' | 'warning' | 'danger' | 'info';
  title?: string;
  children?: React.ReactNode;
  onDismiss?: () => void;
}
export declare function Alert(props: AlertProps): JSX.Element;
