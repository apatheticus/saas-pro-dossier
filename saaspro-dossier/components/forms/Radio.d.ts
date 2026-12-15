/** Radio group; pass options and a value/defaultValue. */
export interface RadioProps {
  options?: Array<string | { value: string; label: string }>;
  value?: string;
  defaultValue?: string;
  name?: string;
  onChange?: (value: string) => void;
}
export declare function Radio(props: RadioProps): JSX.Element;
