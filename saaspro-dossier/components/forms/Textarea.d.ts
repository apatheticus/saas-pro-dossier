/** Multi-line text field matching Input styling. */
export interface TextareaProps {
  label?: string;
  hint?: string;
  error?: string;
  rows?: number;
  placeholder?: string;
  value?: string;
  onChange?: (e: any) => void;
}
export declare function Textarea(props: TextareaProps): JSX.Element;
