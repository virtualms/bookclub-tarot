import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { getUiCopy } from '../data/i18n';
import type { CardId, Locale, TarotCard } from '../domain/types';
import { LIGHTBOX_SURFACE_VARIANTS, getLightboxArtworkVariants } from '../motion/presets';
import { ModalDialog } from './ModalDialog';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons/UiIcons';

export interface AlbumLightboxProps {
  readonly open: boolean;
  readonly locale: Locale;
  readonly card: TarotCard | null;
  readonly currentIndex: number;
  readonly totalCount: number;
  readonly navDirection: -1 | 0 | 1;
  readonly onClose: () => void;
  readonly onStep: (delta: -1 | 1) => void;
}

/**
 * Full-viewport unobstructed artwork lightbox for browsing Major Arcana
 * illustrations from Album mode.
 */
export function AlbumLightbox({
  open,
  locale,
  card,
  currentIndex,
  totalCount,
  navDirection,
  onClose,
  onStep,
}: AlbumLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const [brokenCardId, setBrokenCardId] = useState<CardId | null>(null);

  const isOpen = open && card !== null;
  const showNav = totalCount > 1;
  const copy = getUiCopy(locale);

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

  if (!isOpen) {
    return (
      <ModalDialog
        open={false}
        variant="lightbox"
        labelledBy="album-lightbox-title"
        onClose={onClose}
        onKeyDown={handleKeyDown}
      >
        {null}
      </ModalDialog>
    );
  }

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
      labelledBy="album-lightbox-title"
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
                {copy.albumPositionBadge(currentIndex + 1, totalCount)}
              </span>
            ) : null}
            <h2 id="album-lightbox-title" className="lightbox-title">
              <span className="lightbox-numeral">{card.numeral}</span>
              <span>{card.title[locale]}</span>
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="dialog-close-btn lightbox-close-btn"
            data-action="close-album-lightbox"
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
                data-action="close-album-lightbox-artwork"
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
              data-action="album-lightbox-prev"
              aria-label={copy.prevCardLabel}
              title={copy.prevCardLabel}
              onClick={() => onStep(-1)}
            >
              <ChevronLeftIcon size={18} />
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--icon lightbox-nav-btn"
              data-action="album-lightbox-next"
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
