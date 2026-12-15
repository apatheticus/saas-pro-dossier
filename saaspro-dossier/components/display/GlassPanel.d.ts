/** Frosted-glass surface for chrome: docks, overlays, floating bars. */
export interface GlassPanelProps {
  /** Backdrop blur px */
  blur?: number;
  /** White tint alpha 0–1 */
  tint?: number;
  radius?: string;
  children?: React.ReactNode;
}
export declare function GlassPanel(props: GlassPanelProps): JSX.Element;
