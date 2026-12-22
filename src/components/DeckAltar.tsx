import { AnimatePresence, motion } from 'motion/react';
import type { RefObject } from 'react';
import { CARD_BACK_IMAGE_PATH } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { CopyStatus, Locale, SlotNumber } from '../domain/types';
import {
  CARD_HOVER_SPRING,
  QUICK_DEAL_VARIANTS,
  STATUS_BANNER_VARIANTS,
} from '../motion/presets';

const SLOTS: readonly SlotNumber[] = [1, 2, 3, 4, 5];

export interface DeckAltarProps {
  readonly locale: Locale;
  readonly drawnCount: number;
  readonly copyStatus: CopyStatus;
  readonly onDrawOne: () => void;
  readonly onQuickDeal: (count: SlotNumber) => void;
  readonly onCopyGuide: () => void;
  readonly onReset: () => void;
  readonly copyButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function DeckAltar({
  locale,
  drawnCount,
  copyStatus,
  onDrawOne,
  onQuickDeal,
  onCopyGuide,
  onReset,
  copyButtonRef,
}: DeckAltarProps) {
  const copy = getUiCopy(locale);
  const isFull = drawnCount >= MAX_SPREAD_CARDS;
  const isEmpty = drawnCount === 0;

  return (
    <section className="deck-altar" aria-label={copy.deckRegionLabel}>
      <motion.button
        type="button"
        className="deck-stack-btn"
        data-action="draw-one"
        aria-label={copy.drawCardAria}
        disabled={isFull}
        onClick={onDrawOne}
        whileHover={isFull ? undefined : { y: -4 }}
        whileTap={isFull ? undefined : { y: -1, scale: 0.98 }}
        transition={CARD_HOVER_SPRING}
      >
        <span className="deck-stack-visual">
          <img
            className="deck-stack-img"
            src={CARD_BACK_IMAGE_PATH}
            alt={copy.deckBackAlt}
            width={600}
            height={960}
            decoding="async"
          />
        </span>
      </motion.button>

      <div className="deck-controls">
        <div className="deck-status-row">
          <p className="drawn-counter" data-testid="drawn-counter">
            {copy.drawnCounter(drawnCount, MAX_SPREAD_CARDS)}
          </p>
        </div>

        <p className={`deck-hint-text ${isFull ? 'deck-hint-text--complete' : ''}`}>
          {isFull ? copy.deckLimitReached : copy.emptyTableHint}
        </p>

        <div className="action-bar">
          <button
            type="button"
            className="btn btn--primary"
            data-action="draw-one"
            disabled={isFull}
            onClick={onDrawOne}
          >
            <span aria-hidden="true">✦</span>
            <span>{copy.drawCardCta}</span>
          </button>

          {!isEmpty ? (
            <>
              <button
                ref={copyButtonRef}
                type="button"
                className="btn btn--secondary"
                data-action="copy-guide"
                onClick={onCopyGuide}
              >
                {copy.copyGuideCta}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                data-action="reset-reading"
                onClick={onReset}
              >
                {copy.newReadingCta}
              </button>
            </>
          ) : null}
        </div>

        {isEmpty ? (
          <motion.div
            className="quick-deal-bar"
            role="group"
            aria-label={copy.quickDealLabel}
            variants={QUICK_DEAL_VARIANTS}
            initial="initial"
            animate="animate"
          >
            <span className="quick-deal-label">{copy.quickDealLabel}</span>
            {SLOTS.map((count) => (
              <button
                key={count}
                type="button"
                className="quick-deal-btn"
                data-action="quick-deal"
                data-count={count}
                aria-label={copy.quickDealAria(count)}
                onClick={() => onQuickDeal(count)}
              >
                {copy.quickDealOption(count)}
              </button>
            ))}
          </motion.div>
        ) : null}

        <AnimatePresence>
          {copyStatus === 'copied' ? (
            <motion.p
              key="copy-status-banner"
              className="status-banner"
              role="status"
              variants={STATUS_BANNER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {copy.copySuccessToast}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
