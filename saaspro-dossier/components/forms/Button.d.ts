/**
 * Primary action button with solid, soft and ghost variants.
 * @startingPoint section="Forms" subtitle="Solid, soft, outline, ghost, danger, success" viewport="700x220"
 */
export interface ButtonProps {
  /** `dark` is the outline button for navy cards */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  /** Optional leading icon node */
  icon?: React.ReactNode;
  /** Optional colored glow shadow under filled variants */
  glow?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}
export declare function Button(props: ButtonProps): JSX.Element;
