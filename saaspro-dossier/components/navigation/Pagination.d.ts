/** Page switcher; active page = solid brand (gradient inside `data-gradients`). */
export interface PaginationProps {
  page?: number;
  pages?: number;
  onChange?: (page: number) => void;
}
export declare function Pagination(props: PaginationProps): JSX.Element;
