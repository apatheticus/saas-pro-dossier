/** Overlapping row of small avatars (or short text chips) for "who is in this segment". */
export interface AvatarStackPerson {
  /** Full name; read out to screen readers and shown as the tooltip */
  name: string;
  /** Overrides the initials, e.g. an agency code. Keep to 3 characters and use size 32 for 3 */
  text?: string;
  src?: string;
  color?: 'brand' | 'coral' | 'green' | 'orange' | 'purple' | 'teal';
}
export interface AvatarStackProps {
  people: AvatarStackPerson[];
  size?: number;
  /** Show this many, then a +N chip */
  max?: number;
  /** Ring between avatars; match the surface behind. Default var(--surface-card); use var(--navy-900) on navy */
  ringColor?: string;
}
export declare function AvatarStack(props: AvatarStackProps): JSX.Element;
