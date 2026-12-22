import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { RefObject } from 'react';
import { CARD_BACK_IMAGE_PATH } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { CopyStatus, Locale, SlotNumber } from '../domain/types';
import type { ShareNotice, ShareStatus } from '../hooks/useReadingSession';
import {
  CARD_HOVER_SPRING,
  DECK_SHUFFLE_KEYFRAMES,
  QUICK_DEAL_VARIANTS,
  STATUS_BANNER_VARIANTS,
} from '../motion/presets';

const SLOTS: readonly SlotNumber[] = [1, 2, 3, 4, 5];

export interface DeckAltarProps {
  readonly locale: Locale;
  readonly drawnCount: number;
  readonly revealedCount: number;
  readonly dealFaceDown: boolean;
  readonly isPresentationMode: boolean;
  readonly shuffleVersion: number;
  readonly copyStatus: CopyStatus;
  readonly shareStatus: ShareStatus;
  readonly shareNotice: ShareNotice;
  readonly onDrawOne: () => void;
  readonly onQuickDeal: (count: SlotNumber) => void;
  readonly onToggleDealFaceDown: () => void;
  readonly onRevealAll: () => void;
  readonly onPickTableIcebreaker: () => void;
  readonly onTogglePresentationMode: () => void;
  readonly onCopyGuide: () => void;
  readonly onShareSpread: () => void;
  readonly onReset: () => void;
  readonly onDismissShareNotice: () => void;
  readonly copyButtonRef?: RefObject<HTMLButtonElement | null>;
  readonly shareButtonRef?: RefObject<HTMLButtonElement | null>;
  readonly icebreakerButtonRef?: RefObject<HTMLButtonElement | null>;
  readonly presentationButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function DeckAltar({
  locale,
  drawnCount,
  revealedCount,
  dealFaceDown,
  isPresentationMode,
  shuffleVersion,
  copyStatus,
  shareStatus,
  shareNotice,
  onDrawOne,
  onQuickDeal,
  onToggleDealFaceDown,
  onRevealAll,
  onPickTableIcebreaker,
  onTogglePresentationMode,
  onCopyGuide,
  onShareSpread,
  onReset,
  onDismissShareNotice,
  copyButtonRef,
  shareButtonRef,
  icebreakerButtonRef,
  presentationButtonRef,
}: DeckAltarProps) {
  const copy = getUiCopy(locale);
  const prefersReducedMotion = useReducedMotion();
  const isFull = drawnCount >= MAX_SPREAD_CARDS;
  const isEmpty = drawnCount === 0;
  const hasFaceDown = drawnCount > revealedCount;
  const shouldAnimateShuffle = shuffleVersion > 0 && !prefersReducedMotion;

  return (
    <section className="deck-altar" aria-label={copy.deckRegionLabel}>
      <motion.button
        type="button"
        className="deck-stack-btn"
        data-action="draw-one"
        data-shuffle-version={shuffleVersion}
        aria-label={copy.drawCardAria}
        disabled={isFull}
        onClick={onDrawOne}
        whileHover={isFull ? undefined : { y: -4 }}
        whileTap={isFull ? undefined : { y: -1, scale: 0.98 }}
        transition={CARD_HOVER_SPRING}
      >
        <motion.span
          key={`left-${shuffleVersion}`}
          className="deck-stack-layer deck-stack-layer--left"
          aria-hidden="true"
          animate={shouldAnimateShuffle ? DECK_SHUFFLE_KEYFRAMES.leftLayer : undefined}
          transition={DECK_SHUFFLE_KEYFRAMES.transition}
        />
        <motion.span
          key={`right-${shuffleVersion}`}
          className="deck-stack-layer deck-stack-layer--right"
          aria-hidden="true"
          animate={shouldAnimateShuffle ? DECK_SHUFFLE_KEYFRAMES.rightLayer : undefined}
          transition={DECK_SHUFFLE_KEYFRAMES.transition}
        />
        <motion.span
          key={`top-${shuffleVersion}`}
          className="deck-stack-visual"
          animate={shouldAnimateShuffle ? DECK_SHUFFLE_KEYFRAMES.topCard : undefined}
          transition={DECK_SHUFFLE_KEYFRAMES.transition}
        >
          <img
            className="deck-stack-img"
            src={CARD_BACK_IMAGE_PATH}
            alt={copy.deckBackAlt}
            width={600}
            height={960}
            decoding="async"
          />
        </motion.span>
      </motion.button>

      <div className="deck-controls">
        <div className="deck-status-row">
          <p className="drawn-counter" data-testid="drawn-counter">
            {copy.drawnCounter(drawnCount, MAX_SPREAD_CARDS)}
          </p>

          <button
            type="button"
            role="switch"
            aria-checked={dealFaceDown}
            className={`face-down-switch ${dealFaceDown ? 'face-down-switch--active' : ''}`}
            data-action="toggle-face-down"
            onClick={onToggleDealFaceDown}
          >
            <span className="face-down-switch__track" aria-hidden="true">
              <span className="face-down-switch__thumb" />
            </span>
            <span>{copy.dealFaceDownLabel}</span>
          </button>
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

          {hasFaceDown ? (
            <button
              type="button"
              className="btn btn--secondary"
              data-action="reveal-all"
              onClick={onRevealAll}
            >
              <span aria-hidden="true">✦</span>
              <span>{copy.revealAllCta}</span>
            </button>
          ) : null}

          <button
            ref={icebreakerButtonRef}
            type="button"
            className="btn btn--secondary"
            data-action="pick-table-icebreaker"
            aria-label={copy.tableIcebreakerAria}
            disabled={revealedCount === 0}
            onClick={onPickTableIcebreaker}
          >
            <span aria-hidden="true">✦</span>
            <span>{copy.tableIcebreakerCta}</span>
          </button>

          <button
            ref={presentationButtonRef}
            type="button"
            className="btn btn--secondary"
            data-action="toggle-presentation"
            aria-pressed={isPresentationMode}
            aria-label={copy.presentationModeAria}
            disabled={isEmpty}
            onClick={onTogglePresentationMode}
          >
            <span aria-hidden="true">⤢</span>
            <span>{copy.presentationModeCta}</span>
          </button>

          {!isEmpty ? (
            <>
              <button
                ref={shareButtonRef}
                type="button"
                className="btn btn--secondary"
                data-action="share-spread"
                onClick={onShareSpread}
              >
                {copy.shareSpreadCta}
              </button>
              <button
                ref={copyButtonRef}
                type="button"
                className="btn btn--secondary"
                data-action="copy-guide"
                disabled={revealedCount === 0}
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

          {shareStatus === 'copied' ? (
            <motion.p
              key="share-status-banner"
              className="status-banner"
              data-testid="share-status-banner"
              role="status"
              variants={STATUS_BANNER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {copy.shareSuccessToast}
            </motion.p>
          ) : null}

          {shareNotice === 'invalid-link' ? (
            <motion.div
              key="share-invalid-notice"
              className="status-banner status-banner--warning"
              data-testid="share-invalid-notice"
              role="status"
              variants={STATUS_BANNER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <span>{copy.shareInvalidNotice}</span>
              <button
                type="button"
                className="status-banner__dismiss"
                data-action="dismiss-share-notice"
                aria-label={copy.dismissNoticeAria}
                onClick={onDismissShareNotice}
              >
                ✕
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
