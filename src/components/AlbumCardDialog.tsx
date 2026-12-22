import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, RefObject } from 'react';
import { getUiCopy } from '../data/i18n';
import type { CardId, Locale, TarotCard } from '../domain/types';
import { DIALOG_SURFACE_VARIANTS, getDetailContentVariants } from '../motion/presets';
import { ModalDialog } from './ModalDialog';
import { ArtNouveauFrameSvg } from './artwork/ArtNouveauFrameSvg';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
} from './icons/UiIcons';

export interface AlbumCardDialogProps {
  readonly locale: Locale;
  readonly card: TarotCard | null;
  readonly currentIndex: number;
  readonly totalCount: number;
  readonly navDirection: -1 | 0 | 1;
  readonly onClose: () => void;
  readonly onStep: (delta: -1 | 1) => void;
  readonly onZoomArtwork: () => void;
  readonly artworkTriggerRef?: RefObject<HTMLButtonElement | null>;
}

/**
 * Read-only Album card inspection dialog presenting artwork (with corner zoom
 * affordance), literary keywords, narrative interpretation, discussion hints,
 * and icon-only card stepping without spread-mutation controls.
 */
export function AlbumCardDialog({
  locale,
  card,
  currentIndex,
  totalCount,
  navDirection,
  onClose,
  onStep,
  onZoomArtwork,
  artworkTriggerRef,
}: AlbumCardDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const [brokenCardId, setBrokenCardId] = useState<CardId | null>(null);

  const isOpen = card !== null;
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
        labelledBy="album-detail-title"
        onClose={onClose}
        onKeyDown={handleKeyDown}
      >
        {null}
      </ModalDialog>
    );
  }

  const contentVariants = getDetailContentVariants(navDirection);

  return (
    <ModalDialog
      open={isOpen}
      labelledBy="album-detail-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <motion.div
        className="dialog-surface"
        variants={DIALOG_SURFACE_VARIANTS}
        initial="initial"
        animate="animate"
      >
        <div className="dialog-header">
          <div className="dialog-meta">
            <span className="dialog-badge">
              {copy.albumPositionBadge(currentIndex + 1, totalCount)}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="dialog-close-btn"
            data-action="close-album-dialog"
            aria-label={copy.closeLabel}
            title={copy.closeLabel}
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="dialog-body" tabIndex={0}>
          <motion.div
            key={card.id}
            className="dialog-body-grid"
            variants={contentVariants}
            initial="initial"
            animate="animate"
          >
            <div className="dialog-artwork-col">
              <button
                ref={artworkTriggerRef}
                type="button"
                className="dialog-card-frame dialog-card-frame--interactive"
                data-action="zoom-album-artwork"
                aria-label={copy.zoomArtworkAria(card.title[locale])}
                title={copy.zoomArtworkAria(card.title[locale])}
                onClick={onZoomArtwork}
              >
                <img
                  className={`dialog-card-img ${brokenCardId === card.id ? 'tarot-card-img--broken' : ''}`}
                  src={card.imagePath}
                  alt={card.visualDescription[locale]}
                  width={600}
                  height={960}
                  loading="eager"
                  decoding="sync"
                  onError={() => setBrokenCardId(card.id)}
                />
                <ArtNouveauFrameSvg />
                <span className="dialog-zoom-badge" aria-hidden="true">
                  <ExpandIcon size={16} />
                </span>
              </button>
            </div>

            <div className="dialog-copy-col">
              <div className="dialog-card-heading">
                <span className="dialog-numeral">{card.numeral}</span>
                <h2 id="album-detail-title" className="dialog-title">
                  {card.title[locale]}
                </h2>
              </div>

              <section aria-labelledby="album-keywords-heading">
                <h3 id="album-keywords-heading" className="dialog-section-label">
                  {copy.keywordsHeading}
                </h3>
                <ul className="keyword-list">
                  {card.keywords[locale].map((kw) => (
                    <li key={kw} className="keyword-chip">
                      {kw}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="album-meaning-heading">
                <h3 id="album-meaning-heading" className="dialog-section-label">
                  {copy.literaryMeaningHeading}
                </h3>
                <p className="literary-description">{card.literaryDescription[locale]}</p>
              </section>

              <section aria-labelledby="album-hints-heading">
                <h3 id="album-hints-heading" className="dialog-section-label">
                  {copy.discussionHintsHeading}
                </h3>
                <ol className="hints-list">
                  {card.discussionHints[locale].map((hint, idx) => (
                    <li key={hint} className="hint-item">
                      <span className="hint-number" aria-hidden="true">
                        {idx + 1}.
                      </span>
                      <span className="hint-body">
                        <span>{hint}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </motion.div>
        </div>

        {showNav ? (
          <div className="dialog-footer">
            <button
              type="button"
              className="btn btn--secondary btn--icon dialog-nav-btn"
              data-action="album-prev-card"
              aria-label={copy.prevCardLabel}
              title={copy.prevCardLabel}
              onClick={() => onStep(-1)}
            >
              <ChevronLeftIcon size={18} />
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--icon dialog-nav-btn"
              data-action="album-next-card"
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
