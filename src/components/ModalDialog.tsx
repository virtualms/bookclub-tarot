import { useEffect, useRef } from 'react';
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';

export interface ModalDialogProps {
  readonly open: boolean;
  readonly labelledBy: string;
  readonly compact?: boolean;
  readonly variant?: 'default' | 'compact' | 'lightbox';
  readonly onClose: () => void;
  readonly onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  readonly children: ReactNode;
}

function showModalSafe(dialog: HTMLDialogElement): void {
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) {
      dialog.showModal();
    }
  } else {
    dialog.setAttribute('open', '');
  }
}

function closeModalSafe(dialog: HTMLDialogElement): void {
  if (typeof dialog.close === 'function') {
    if (dialog.open) {
      dialog.close();
    }
  } else {
    dialog.removeAttribute('open');
  }
}

/**
 * Reusable accessible native `<dialog>` wrapper that stays jsdom-safe,
 * supports backdrop and Escape dismissal, and preserves semantic modal attributes.
 */
export function ModalDialog({
  open,
  labelledBy,
  compact = false,
  variant,
  onClose,
  onKeyDown,
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      showModalSafe(dialog);
    } else {
      closeModalSafe(dialog);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [onClose]);

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }
    onKeyDown?.(event);
  };

  const resolvedVariant = variant ?? (compact ? 'compact' : 'default');
  const className =
    resolvedVariant === 'compact'
      ? 'tarot-dialog tarot-dialog--compact'
      : resolvedVariant === 'lightbox'
        ? 'tarot-dialog tarot-dialog--lightbox'
        : 'tarot-dialog';

  return (
    <dialog
      ref={dialogRef}
      className={className}
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {open ? children : null}
    </dialog>
  );
}
