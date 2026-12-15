/** Colored icon chip, the system's signature motif. Solid by default; gradient inside `data-gradients`. */
export interface IconTileProps {
  color?: 'brand' | 'coral' | 'green' | 'orange' | 'purple' | 'navy';
  /** Square size in px */
  size?: number;
  radius?: number;
  children?: React.ReactNode;
}
export declare function IconTile(props: IconTileProps): JSX.Element;
