/** Circular avatar; initials fallback on a solid accent (gradient inside `data-gradients`), status dot, ring. */
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: number;
  color?: 'brand' | 'coral' | 'green' | 'orange' | 'purple';
  /** White + brand halo ring */
  ring?: boolean;
  status?: 'online' | 'away' | 'busy' | 'offline';
}
export declare function Avatar(props: AvatarProps): JSX.Element;
