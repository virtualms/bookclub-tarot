import { AnimatePresence, motion } from 'motion/react';
import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { getModifierById } from '../data/positions';
import type { IcebreakerPromptRef } from '../domain/icebreaker';
import type { DrawnSlot, Locale } from '../domain/types';
import { ICEBREAKER_SPOTLIGHT_VARIANTS } from '../motion/presets';
import { CloseIcon } from './icons/UiIcons';

export interface IcebreakerSpotlightProps {
  readonly locale: Locale;
  readonly selection: IcebreakerPromptRef | null;
  readonly slot: DrawnSlot | null;
  readonly presentationMode?: boolean;
  readonly onPickAnother: () => void;
  readonly onOpenCard: () => void;
  readonly onDismiss: () => void;
}

/**
 * High-contrast celestial spotlight surfacing a single random discussion prompt
 * drawn from the revealed spread, with source attribution and quick actions.
 */
export function IcebreakerSpotlight({
  locale,
  selection,
  slot,
  presentationMode = false,
  onPickAnother,
  onOpenCard,
  onDismiss,
}: IcebreakerSpotlightProps) {
  const copy = getUiCopy(locale);

  const isVisible = selection !== null && slot !== null && slot.revealed;
  const card = isVisible ? getCardById(selection.cardId) : null;
  const activeMod =
    isVisible && slot.modifierId ? getModifierById(slot.modifierId) : null;
  const promptText =
    isVisible && card ? (card.discussionHints[locale][selection.promptIndex] ?? '') : '';

  return (
    <AnimatePresence>
      {isVisible && card && promptText ? (
        <motion.section
          key="icebreaker-spotlight"
          className={`icebreaker-spotlight ${
            presentationMode ? 'icebreaker-spotlight--presentation' : ''
          }`}
          data-testid="icebreaker-spotlight"
          aria-label={copy.icebreakerRegionLabel}
          variants={ICEBREAKER_SPOTLIGHT_VARIANTS}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <div className="icebreaker-spotlight__head">
            <div className="icebreaker-spotlight__meta">
              <span className="icebreaker-spotlight__eyebrow">
                <span aria-hidden="true">✦</span> {copy.icebreakerEyebrow}
              </span>
              <span
                className="icebreaker-spotlight__source"
                data-testid="icebreaker-spotlight-source"
              >
                0{slot.position} · {card.numeral} · {card.title[locale]}
              </span>
              {activeMod ? (
                <span
                  className="icebreaker-spotlight__lens"
                  data-testid="icebreaker-spotlight-lens"
                >
                  ✦ {activeMod.label[locale]}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              className="dialog-close-btn icebreaker-spotlight__dismiss"
              data-action="icebreaker-dismiss"
              aria-label={copy.closeLabel}
              title={copy.closeLabel}
              onClick={onDismiss}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <blockquote
            key={`${selection.cardId}-${selection.promptIndex}`}
            className="icebreaker-spotlight__quote"
            data-testid="icebreaker-spotlight-text"
          >
            {promptText}
          </blockquote>

          <div className="icebreaker-spotlight__actions">
            <button
              type="button"
              className="btn btn--primary icebreaker-spotlight__btn"
              data-action="icebreaker-another"
              onClick={onPickAnother}
            >
              <span aria-hidden="true">✦</span>
              <span>{copy.icebreakerAnotherCta}</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary icebreaker-spotlight__btn"
              data-action="icebreaker-open-card"
              onClick={onOpenCard}
            >
              {copy.icebreakerOpenCardCta}
            </button>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
