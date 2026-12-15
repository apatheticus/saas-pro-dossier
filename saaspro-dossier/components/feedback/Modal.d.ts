/** Centered dialog over blurred scrim; scales in on --ease-enter. */
export interface ModalProps {
  open: boolean;
  title?: string;
  onClose?: () => void;
  footer?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
}
export declare function Modal(props: ModalProps): JSX.Element | null;
