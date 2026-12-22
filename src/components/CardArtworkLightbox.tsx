import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import type { CardId, ReadingState } from '../domain/types';
import { LIGHTBOX_SURFACE_VARIANTS, getLightboxArtworkVariants } from '../motion/presets';
import { ModalDialog } from './ModalDialog';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons/UiIcons';

export interface CardArtworkLightboxProps {
  readonly open: boolean;
  readonly state: ReadingState;
  readonly navDirection: -1 | 0 | 1;
  readonly onClose: () => void;
  readonly onStep: (delta: -1 | 1) => void;
}

/**
 * Full-viewport unobstructed tarot artwork lightbox rendered as a Top Layer
 * sibling dialog above CardDetailDialog.
 */
export function CardArtworkLightbox({
  open,
  state,
  navDirection,
  onClose,
  onStep,
}: CardArtworkLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const [brokenCardId, setBrokenCardId] = useState<CardId | null>(null);

  const cardIndex = state.activeCardIndex;
  const slot = cardIndex !== null ? state.drawn[cardIndex] : undefined;
  const isOpen = open && cardIndex !== null && slot !== undefined && slot.revealed;
  const totalDrawn = state.drawn.length;
  const revealedCount = state.drawn.filter((entry) => entry.revealed).length;
  const showNav = revealedCount > 1;

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      closeButtonRef.current?.focus();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (!isOpen || !showNav) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onStep(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      onStep(1);
    }
  };

  if (!isOpen || !slot) {
    return (
      <ModalDialog
        open={false}
        variant="lightbox"
        labelledBy="lightbox-card-title"
        onClose={onClose}
        onKeyDown={handleKeyDown}
      >
        {null}
      </ModalDialog>
    );
  }

  const card = getCardById(slot.cardId);
  const { locale } = state;
  const copy = getUiCopy(locale);
  const isBroken = brokenCardId === card.id;
  const artworkVariants = getLightboxArtworkVariants(navDirection);

  const handleStageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <ModalDialog
      open={isOpen}
      variant="lightbox"
      labelledBy="lightbox-card-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <motion.div
        className="lightbox-surface"
        variants={LIGHTBOX_SURFACE_VARIANTS}
        initial="initial"
        animate="animate"
      >
        <div className="lightbox-header">
          <div className="lightbox-meta">
            {showNav ? (
              <span className="dialog-badge">
                {copy.dialogPositionBadge(cardIndex + 1, totalDrawn)}
              </span>
            ) : null}
            <h2 id="lightbox-card-title" className="lightbox-title">
              <span className="lightbox-numeral">{card.numeral}</span>
              <span>{card.title[locale]}</span>
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="dialog-close-btn lightbox-close-btn"
            data-action="close-lightbox"
            aria-label={copy.lightboxCloseAria}
            title={copy.closeLabel}
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="lightbox-stage" onClick={handleStageClick}>
          <motion.div
            key={card.id}
            className="lightbox-artwork-motion"
            variants={artworkVariants}
            initial="initial"
            animate="animate"
            onClick={handleStageClick}
          >
            {isBroken ? (
              <div className="lightbox-broken-fallback" role="status">
                <span className="lightbox-numeral">{card.numeral}</span>
                <p className="lightbox-fallback-title">{card.title[locale]}</p>
                <p className="lightbox-fallback-desc">{card.visualDescription[locale]}</p>
                <p className="lightbox-fallback-note">{copy.lightboxBrokenFallback}</p>
              </div>
            ) : (
              <button
                type="button"
                className="lightbox-artwork-btn"
                data-action="close-lightbox-artwork"
                aria-label={copy.lightboxArtworkClickAria(card.title[locale])}
                onClick={onClose}
              >
                <img
                  className="lightbox-artwork-img"
                  src={card.imagePath}
                  alt={card.visualDescription[locale]}
                  width={600}
                  height={960}
                  loading="eager"
                  decoding="sync"
                  onError={() => setBrokenCardId(card.id)}
                />
              </button>
            )}
          </motion.div>
        </div>

        {showNav ? (
          <div className="lightbox-footer">
            <button
              type="button"
              className="btn btn--secondary btn--icon lightbox-nav-btn"
              data-action="lightbox-prev-card"
              aria-label={copy.prevCardLabel}
              title={copy.prevCardLabel}
              onClick={() => onStep(-1)}
            >
              <ChevronLeftIcon size={18} />
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--icon lightbox-nav-btn"
              data-action="lightbox-next-card"
              aria-label={copy.nextCardLabel}
              title={copy.nextCardLabel}
              onClick={() => onStep(1)}
            >
              <ChevronRightIcon size={18} />
            </button>
          </div>
        ) : null}
      </motion.div>
    </ModalDialog>
  );
}
