/** Horizontal progress bar; solid fill (gradient inside `data-gradients`). */
export interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: 'brand' | 'green' | 'coral' | 'orange' | 'purple';
  height?: number;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
