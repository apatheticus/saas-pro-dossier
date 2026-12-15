/** Number that counts up with ease-out cubic. Under prefers-reduced-motion it shows its final value at once and never counts. */
export interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}
export declare function AnimatedCounter(props: AnimatedCounterProps): JSX.Element;
