/** Striped segment bar: label, value and a diagonal-striped brand fill. Lay several out in a grid for a timeline or a split. */
export interface SegmentBarProps {
  label: string;
  /** Text shown at the right (count, amount or date). Set in JetBrains Mono unless `date` is on */
  value?: string | number;
  /** The value is a date: Plus Jakarta Sans with tabular-nums instead of mono */
  date?: boolean;
  /** Only the bar, with no label line: for a cell in a ListRow. `label` (and `value`) are still read out */
  bare?: boolean;
  /** Fill, 0 to 100 */
  percent?: number;
  /** Helper line under the bar */
  note?: string;
  /** Use on navy cards: lighter stripes on a white-alpha track */
  dark?: boolean;
  height?: number;
  /** Shown under the bar, e.g. an AvatarStack */
  children?: React.ReactNode;
}
export declare function SegmentBar(props: SegmentBarProps): JSX.Element;
