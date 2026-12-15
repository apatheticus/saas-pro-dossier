/** Loading spinner: ring (default), dots, or bars. */
export interface SpinnerProps {
  size?: number;
  variant?: 'ring' | 'dots' | 'bars';
  color?: string;
}
export declare function Spinner(props: SpinnerProps): JSX.Element;
