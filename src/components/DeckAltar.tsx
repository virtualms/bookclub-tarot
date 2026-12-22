import { AnimatePresence, motion } from 'motion/react';
import type { RefObject } from 'react';
import { getUiCopy } from '../data/i18n';
import type { CopyStatus, Locale, SlotNumber } from '../domain/types';
import type { ShareNotice, ShareStatus } from '../hooks/useReadingSession';
import { QUICK_DEAL_VARIANTS, STATUS_BANNER_VARIANTS } from '../motion/presets';

const SLOTS: readonly SlotNumber[] = [1, 2, 3, 4, 5];

export interface DeckAltarProps {
  readonly locale: Locale;
  readonly drawnCount: number;
  readonly revealedCount: number;
  readonly dealFaceDown: boolean;
  readonly isPresentationMode: boolean;
  readonly copyStatus: CopyStatus;
  readonly shareStatus: ShareStatus;
  readonly shareNotice: ShareNotice;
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

/**
 * Streamlined upper quick-commands bar providing quick-deal presets, face-down
 * dealing toggle, icebreaker, presentation mode, sharing, guide export, reset,
 * and recovery/status notices while the physical tarot deck sits on the table.
 */
export function DeckAltar({
  locale,
  drawnCount,
  revealedCount,
  dealFaceDown,
  isPresentationMode,
  copyStatus,
  shareStatus,
  shareNotice,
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
  const isEmpty = drawnCount === 0;
  const hasFaceDown = drawnCount > revealedCount;

  return (
    <section className="deck-altar" aria-label={copy.deckRegionLabel}>
      <div className="deck-controls">
        <div className="deck-commands-row">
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

          <div className="action-bar">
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
                <svg
                  className="btn__icon-svg"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                </svg>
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
                    <svg
                      className="btn__icon-svg"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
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
                    <svg
                      className="btn__icon-svg"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--icon"
                    data-action="reset-reading"
                    aria-label={copy.newReadingCta}
                    title={copy.newReadingCta}
                    onClick={onReset}
                  >
                    <svg
                      className="btn__icon-svg btn__icon-svg--refresh"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                      <path d="M21 3v6h-6" />
                    </svg>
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
                onClick={onDismissShareNotice}
              >
                ✕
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
              <svg
                className="copy-toast__icon"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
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
              <svg
                className="copy-toast__icon"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{copy.shareSuccessToast}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
