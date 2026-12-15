/** Glass toast notification with colored icon tile and optional countdown bar. */
export interface ToastProps {
  status?: 'success' | 'warning' | 'danger' | 'info' | 'brand';
  title: string;
  message?: string;
  /** 0–100 countdown bar width */
  progress?: number;
  onDismiss?: () => void;
}
export declare function Toast(props: ToastProps): JSX.Element;
