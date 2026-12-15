/** Tab strip: underline (default) or pills segmented control. */
export interface TabsProps {
  tabs: string[];
  value?: string;
  defaultValue?: string;
  variant?: 'underline' | 'pills';
  /** Pills only: set when the tabs sit on a dark card */
  dark?: boolean;
  onChange?: (tab: string) => void;
}
export declare function Tabs(props: TabsProps): JSX.Element;
