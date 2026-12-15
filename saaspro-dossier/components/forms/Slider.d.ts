/** Range slider with a solid brand fill and value readout. */
export interface SliderProps {
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  showValue?: boolean;
  unit?: string;
  onChange?: (value: number) => void;
}
export declare function Slider(props: SliderProps): JSX.Element;
