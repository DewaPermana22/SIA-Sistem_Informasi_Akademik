export interface ModalPropsType {
    isOpen: boolean;
    onClose: () => void;
    onSubmit?: () => void;
}