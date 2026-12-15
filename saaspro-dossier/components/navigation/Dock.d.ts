/** Floating glass dock of solid icon tiles (quick actions / mobile nav); gradient tiles inside `data-gradients`. */
export interface DockItem {
  label: string;
  icon?: React.ReactNode;
  /** Override tile gradient (CSS value) */
  gradient?: string;
}
export interface DockProps {
  items: DockItem[];
  active?: string;
  onSelect?: (label: string) => void;
}
export declare function Dock(props: DockProps): JSX.Element;
