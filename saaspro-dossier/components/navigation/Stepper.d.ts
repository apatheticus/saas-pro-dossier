/** Horizontal wizard steps with check marks. */
export interface StepperProps {
  steps: string[];
  /** 0-based index of the active step */
  current?: number;
}
export declare function Stepper(props: StepperProps): JSX.Element;
