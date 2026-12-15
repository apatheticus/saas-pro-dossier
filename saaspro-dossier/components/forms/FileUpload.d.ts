/** Drag-and-drop file dropzone with file list. */
export interface FileUploadProps {
  label?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
}
export declare function FileUpload(props: FileUploadProps): JSX.Element;
