import { motion } from 'motion/react';
import type { RefObject } from 'react';
import { getUiCopy } from '../data/i18n';
import type { Locale } from '../domain/types';
import { PRESENTATION_BAR_VARIANTS } from '../motion/presets';
import { CloseIcon } from './icons/UiIcons';

export interface PresentationBarProps {
  readonly locale: Locale;
  readonly revealedCount: number;
  readonly onPickIcebreaker: () => void;
  readonly onExitPresentation: () => void;
  readonly icebreakerButtonRef?: RefObject<HTMLButtonElement | null>;
}

/**
 * Discreet high-contrast floating control bar shown in Presentation / Clean Table Mode,
 * offering one-tap Icebreaker access and clean Exit controls without cluttering the spread.
 */
export function PresentationBar({
  locale,
  revealedCount,
  onPickIcebreaker,
  onExitPresentation,
  icebreakerButtonRef,
}: PresentationBarProps) {
  const copy = getUiCopy(locale);

  return (
    <motion.div
      className="presentation-bar"
      data-testid="presentation-bar"
      role="toolbar"
      aria-label={copy.presentationBarLabel}
      variants={PRESENTATION_BAR_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <button
        ref={icebreakerButtonRef}
        type="button"
        className="btn btn--secondary presentation-bar__btn"
        data-action="presentation-icebreaker"
        aria-label={copy.tableIcebreakerAria}
        disabled={revealedCount === 0}
        onClick={onPickIcebreaker}
      >
        <span aria-hidden="true">✦</span>
        <span>{copy.tableIcebreakerCta}</span>
      </button>

      <button
        type="button"
        className="btn btn--primary btn--icon presentation-bar__exit"
        data-action="exit-presentation"
        aria-label={copy.presentationExitAria}
        title={copy.presentationExitAria}
        onClick={onExitPresentation}
      >
        <CloseIcon size={18} />
      </button>
    </motion.div>
  );
}
