/** Native select styled to match Input, with chevron. */
export interface SelectProps {
  label?: string;
  options?: Array<string | { value: string; label: string }>;
  hint?: string;
  error?: string;
  /** For navy cards: navy fill, white text, light outline */
  dark?: boolean;
  /** 30px high, for use inside list rows and board cards */
  compact?: boolean;
  value?: string;
  onChange?: (e: any) => void;
  /** Name for screen readers when there is no visible label */
  'aria-label'?: string;
}
export declare function Select(props: SelectProps): JSX.Element;
