import { Button } from "../Button";
import { Modal } from "../Modal";
import { ConfirmMessage } from "./ConfirmDialog.styles";
import type { ConfirmDialogProps } from "./ConfirmDialog.types";

export function ConfirmDialog({
  open,
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  size = "sm",
  onConfirm,
  onCancel,
  className,
  style,
}: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      size={size}
      className={className}
      style={style}
      closeOnBackdrop={false}
      footer={
        <>
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "danger" ? "danger" : "primary"}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <ConfirmMessage>{message}</ConfirmMessage>
    </Modal>
  );
}

ConfirmDialog.displayName = "ConfirmDialog";
