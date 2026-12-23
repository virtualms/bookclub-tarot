import { AnimatePresence, motion } from 'motion/react';
import type { RefObject } from 'react';
import { ALL_DECKS_ID, DECK_CATALOG } from '../data/decks';
import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { CopyStatus, Locale, ReadingDeckId } from '../domain/types';
import type { ShareNotice, ShareStatus } from '../hooks/useReadingSession';
import { STATUS_BANNER_VARIANTS } from '../motion/presets';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  FullscreenIcon,
  LinkIcon,
  RedrawIcon,
} from './icons/UiIcons';

export interface DeckAltarProps {
  readonly locale: Locale;
  readonly activeDeckId: ReadingDeckId;
  readonly drawnCount: number;
  readonly revealedCount: number;
  readonly dealFaceDown: boolean;
  readonly isPresentationMode: boolean;
  readonly copyStatus: CopyStatus;
  readonly shareStatus: ShareStatus;
  readonly shareNotice: ShareNotice;
  readonly onSelectDeck: (deckId: ReadingDeckId) => void;
  readonly onDrawAll: () => void;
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

/**
 * Streamlined upper quick-commands bar providing a single "Draw All" button,
 * face-down dealing toggle, reveal all, icebreaker, presentation mode, sharing,
 * guide export, reset, and recovery/status notices while the physical tarot deck
 * sits on the table.
 */
export function DeckAltar({
  locale,
  activeDeckId,
  drawnCount,
  revealedCount,
  dealFaceDown,
  isPresentationMode,
  copyStatus,
  shareStatus,
  shareNotice,
  onSelectDeck,
  onDrawAll,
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
  const isEmpty = drawnCount === 0;
  const remainingSlots = Math.max(0, MAX_SPREAD_CARDS - drawnCount);
  const isFull = remainingSlots === 0;
  const hasFaceDown = drawnCount > revealedCount;

  return (
    <section className="deck-altar" aria-label={copy.deckRegionLabel}>
      <div className="deck-controls">
        <div className="deck-commands-row">
          <div className="action-bar">
            <select
              className="deck-select"
              data-action="select-deck"
              data-testid="reading-deck-select"
              aria-label={copy.deckSelectAria}
              value={activeDeckId}
              onChange={(event) => onSelectDeck(event.target.value as ReadingDeckId)}
            >
              {DECK_CATALOG.map((deck) => (
                <option key={deck.id} value={deck.id}>
                  {deck.name[locale]}
                </option>
              ))}
              <option value={ALL_DECKS_ID}>{copy.readingAllDecksOption}</option>
            </select>

            <button
              type="button"
              className="btn btn--primary"
              data-action="draw-all"
              aria-label={copy.drawAllAria(remainingSlots)}
              disabled={isFull}
              onClick={onDrawAll}
            >
              <span aria-hidden="true">✦</span>
              <span>{copy.drawAllCta}</span>
            </button>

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

            <div className="action-bar__icons">
              <button
                ref={presentationButtonRef}
                type="button"
                className="btn btn--secondary btn--icon"
                data-action="toggle-presentation"
                aria-pressed={isPresentationMode}
                aria-label={copy.presentationModeAria}
                title={copy.presentationModeCta}
                disabled={isEmpty}
                onClick={onTogglePresentationMode}
              >
                <FullscreenIcon size={18} />
              </button>

              {!isEmpty ? (
                <>
                  <button
                    ref={shareButtonRef}
                    type="button"
                    className="btn btn--secondary btn--icon"
                    data-action="share-spread"
                    aria-label={copy.shareSpreadCta}
                    title={copy.shareSpreadCta}
                    onClick={onShareSpread}
                  >
                    <LinkIcon size={18} />
                  </button>
                  <button
                    ref={copyButtonRef}
                    type="button"
                    className="btn btn--secondary btn--icon"
                    data-action="copy-guide"
                    aria-label={copy.copyGuideCta}
                    title={copy.copyGuideCta}
                    disabled={revealedCount === 0}
                    onClick={onCopyGuide}
                  >
                    <CopyIcon size={18} />
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--icon"
                    data-action="reset-reading"
                    aria-label={copy.newReadingCta}
                    title={copy.newReadingCta}
                    onClick={onReset}
                  >
                    <RedrawIcon size={18} className="btn__icon-svg--refresh" />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>

        <AnimatePresence>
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
                title={copy.dismissNoticeAria}
                onClick={onDismissShareNotice}
              >
                <CloseIcon size={15} />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="copy-toast-host">
        <AnimatePresence>
          {copyStatus === 'copied' ? (
            <motion.div
              key="copy-status-banner"
              className="status-banner copy-toast"
              data-testid="copy-status-banner"
              role="status"
              variants={STATUS_BANNER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <CheckIcon size={16} />
              <span>{copy.copySuccessToast}</span>
            </motion.div>
          ) : null}

          {shareStatus === 'copied' ? (
            <motion.div
              key="share-status-banner"
              className="status-banner copy-toast"
              data-testid="share-status-banner"
              role="status"
              variants={STATUS_BANNER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <CheckIcon size={16} />
              <span>{copy.shareSuccessToast}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
