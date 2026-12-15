/** Tab-column chart: chunky rounded-top columns with the number on top and the label inside. For 3 to 7 ordered categories with short names. */
export interface TabColumnItem {
  label: string;
  value: number;
  /** Text shown instead of the raw value, e.g. '50%' */
  display?: string;
  /** Makes the column a link */
  href?: string;
}
export interface TabColumnsProps {
  items: TabColumnItem[];
  /** Index of the brand-filled column, 'max' for the tallest (default), or 'none' */
  active?: number | 'max' | 'none';
  /** Column height at value 0 and at the largest value, in px */
  minHeight?: number;
  maxHeight?: number;
  dark?: boolean;
  /** Makes the columns buttons */
  onSelect?: (item: TabColumnItem, index: number) => void;
}
export declare function TabColumns(props: TabColumnsProps): JSX.Element;
