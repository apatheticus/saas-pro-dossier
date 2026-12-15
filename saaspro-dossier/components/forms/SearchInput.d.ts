/** Search field, a rounded rectangle like Input; glass variant for the brand top bar. */
export interface SearchInputProps {
  placeholder?: string;
  /** Navy-tinted glass with white text, for use on the brand top bar */
  glass?: boolean;
  onChange?: (e: any) => void;
}
export declare function SearchInput(props: SearchInputProps): JSX.Element;
