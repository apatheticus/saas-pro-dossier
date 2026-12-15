/** Square icon-only button; always pass `label` for accessibility. */
export interface IconButtonProps {
  /** `dark` is the outline button for navy cards */
  variant?: 'primary' | 'outline' | 'ghost' | 'glass' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  /** Accessible name (required) */
  label: string;
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
