/** App sidebar; active item gets a solid brand pill (gradient inside `data-gradients`). */
export interface SidebarItem {
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}
export interface SidebarProps {
  items: SidebarItem[];
  active?: string;
  onSelect?: (label: string) => void;
  footer?: React.ReactNode;
  width?: number;
}
export declare function Sidebar(props: SidebarProps): JSX.Element;
