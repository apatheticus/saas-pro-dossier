/** Surface card; light (default) or dark navy for dense data. */
export interface CardProps {
  title?: string;
  /** Node rendered top-right (menu, select, link) */
  action?: React.ReactNode;
  /** Dark navy variant for charts and tables */
  dark?: boolean;
  /** Lift on hover */
  hover?: boolean;
  padding?: number;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;
