/** Data table; light or dark navy, with row hover. */
export interface TableColumn {
  header: string;
  key?: string;
  align?: 'left' | 'right' | 'center';
  /** Monospace cell (IDs, amounts) */
  mono?: boolean;
  render?: (row: any) => React.ReactNode;
}
export interface TableProps {
  columns: TableColumn[];
  rows: any[];
  dark?: boolean;
  compact?: boolean;
}
export declare function Table(props: TableProps): JSX.Element;
