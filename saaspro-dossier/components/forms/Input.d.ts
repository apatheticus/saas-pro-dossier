/** Text input with label, hint, error and prefix/suffix slots. */
export interface InputProps {
  label?: string;
  hint?: string;
  /** Error message; also switches border to danger */
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  size?: 'sm' | 'md';
  placeholder?: string;
  value?: string;
  onChange?: (e: any) => void;
}
export declare function Input(props: InputProps): JSX.Element;
