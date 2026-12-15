/** Rounded filter/selection pill; active = solid brand (gradient inside `data-gradients`). */
export interface PillProps {
  active?: boolean;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  onClick?: () => void;
}
export declare function Pill(props: PillProps): JSX.Element;
