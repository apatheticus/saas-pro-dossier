/** Small navy tile for one fact inside a DetailPanel (or any raised dark panel). */
export interface TileProps {
  label: string;
  /** 14px icon before the label */
  icon?: React.ReactNode;
  value?: React.ReactNode;
  /** Dim line or a Badge under the value */
  note?: React.ReactNode;
  /** JetBrains Mono for amounts and IDs */
  mono?: boolean;
  /** Hatched, dashed tile for "nothing here yet" or an add slot */
  empty?: boolean;
  children?: React.ReactNode;
}
export declare function Tile(props: TileProps): JSX.Element;
