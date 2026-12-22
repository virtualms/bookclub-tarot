import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { getUiCopy } from '../data/i18n';
import type { Locale } from '../domain/types';
import { DIALOG_SURFACE_VARIANTS } from '../motion/presets';
import { ModalDialog } from './ModalDialog';
import { CloseIcon } from './icons/UiIcons';

export interface CopyFallbackDialogProps {
  readonly open: boolean;
  readonly locale: Locale;
  readonly text: string;
  readonly title?: string;
  readonly hint?: string;
  readonly onClose: () => void;
}

export function CopyFallbackDialog({
  open,
  locale,
  text,
  title,
  hint,
  onClose,
}: CopyFallbackDialogProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const copy = getUiCopy(locale);
  const resolvedTitle = title ?? copy.copyFallbackTitle;
  const resolvedHint = hint ?? copy.copyFallbackHint;

  useEffect(() => {
    if (open) {
      textareaRef.current?.focus();
      textareaRef.current?.select();
    }
  }, [open]);

  const handleSelectAll = () => {
    textareaRef.current?.focus();
    textareaRef.current?.select();
  };

  return (
    <ModalDialog open={open} labelledBy="copy-fallback-title" compact onClose={onClose}>
      <motion.div
        className="dialog-surface"
        variants={DIALOG_SURFACE_VARIANTS}
        initial="initial"
        animate="animate"
      >
        <div className="dialog-header">
          <h2 id="copy-fallback-title" className="dialog-badge">
            {resolvedTitle}
          </h2>
          <button
            type="button"
            className="dialog-close-btn"
            data-action="close-fallback"
            aria-label={copy.closeLabel}
            title={copy.closeLabel}
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="fallback-body" tabIndex={0}>
          <p className="deck-hint-text">{resolvedHint}</p>
          <textarea
            ref={textareaRef}
            className="fallback-textarea"
            readOnly
            aria-label={resolvedTitle}
            value={text}
          />
          <div className="action-bar">
            <button
              type="button"
              className="btn btn--primary"
              data-action="select-fallback-text"
              onClick={handleSelectAll}
            >
              {copy.copyFallbackSelectAll}
            </button>
          </div>
        </div>
      </motion.div>
    </ModalDialog>
  );
}
