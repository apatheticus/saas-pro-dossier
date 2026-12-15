/** Breadcrumb trail; last item is the current page. */
export interface BreadcrumbProps {
  items: Array<string | { label: string; href?: string }>;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
