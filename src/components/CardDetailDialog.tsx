import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, RefObject } from 'react';
import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS, getModifierById } from '../data/positions';
import type { CardId, ModifierId, ReadingState } from '../domain/types';
import {
  DIALOG_SURFACE_VARIANTS,
  MODIFIER_CALLOUT_VARIANTS,
  getDetailContentVariants,
} from '../motion/presets';
import { ModalDialog } from './ModalDialog';
import { ArtNouveauFrameSvg } from './artwork/ArtNouveauFrameSvg';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
  RedrawIcon,
} from './icons/UiIcons';

export interface CardDetailDialogProps {
  readonly state: ReadingState;
  readonly navDirection: -1 | 0 | 1;
  readonly highlightedPromptIndex?: number | null;
  readonly onClose: () => void;
  readonly onStep: (delta: -1 | 1) => void;
  readonly onRedrawCard: (index: number) => void;
  readonly onToggleModifier: (index: number, modifierId: ModifierId | null) => void;
  readonly onRandomModifier: (index: number) => void;
  readonly onPickCardIcebreaker?: () => void;
  readonly onZoomArtwork: () => void;
  readonly artworkTriggerRef?: RefObject<HTMLButtonElement | null>;
}

export function CardDetailDialog({
  state,
  navDirection,
  highlightedPromptIndex = null,
  onClose,
  onStep,
  onRedrawCard,
  onToggleModifier,
  onRandomModifier,
  onPickCardIcebreaker,
  onZoomArtwork,
  artworkTriggerRef,
}: CardDetailDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const redrawButtonRef = useRef<HTMLButtonElement | null>(null);
  const hintItemRefs = useRef<Map<number, HTMLLIElement | null>>(new Map());
  const wasOpenRef = useRef(false);
  const pendingRedrawFocusRef = useRef(false);
  const [brokenCardId, setBrokenCardId] = useState<CardId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const cardIndex = state.activeCardIndex;
  const slot = cardIndex !== null ? state.drawn[cardIndex] : undefined;
  const isOpen = cardIndex !== null && slot !== undefined && slot.revealed;
  const revealedCount = state.drawn.filter((entry) => entry.revealed).length;
  const showNav = revealedCount > 1;

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      closeButtonRef.current?.focus();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && pendingRedrawFocusRef.current) {
      pendingRedrawFocusRef.current = false;
      redrawButtonRef.current?.focus();
    }
  }, [isOpen, slot?.cardId]);

  useEffect(() => {
    if (!isOpen || highlightedPromptIndex === null) {
      return;
    }
    const target = hintItemRefs.current.get(highlightedPromptIndex);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({
        block: 'nearest',
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [isOpen, slot?.cardId, highlightedPromptIndex, prefersReducedMotion]);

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

  const handleRedrawClick = () => {
    if (cardIndex === null) return;
    pendingRedrawFocusRef.current = true;
    onRedrawCard(cardIndex);
  };

  const { locale } = state;
  const copy = getUiCopy(locale);

  if (!isOpen || !slot) {
    return (
      <ModalDialog
        open={false}
        labelledBy="card-detail-title"
        onClose={onClose}
        onKeyDown={handleKeyDown}
      >
        {null}
      </ModalDialog>
    );
  }

  const card = getCardById(slot.cardId);
  const activeMod = slot.modifierId ? getModifierById(slot.modifierId) : null;
  const totalDrawn = state.drawn.length;
  const contentVariants = getDetailContentVariants(navDirection);

  return (
    <ModalDialog
      open={isOpen}
      labelledBy="card-detail-title"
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
              {copy.dialogPositionBadge(cardIndex + 1, totalDrawn)}
            </span>
            {activeMod ? (
              <span className="dialog-modifier-tag">✦ {activeMod.label[locale]}</span>
            ) : null}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="dialog-close-btn"
            data-action="close-dialog"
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
                data-action="zoom-artwork"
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

              <button
                ref={redrawButtonRef}
                type="button"
                className="btn btn--ghost dialog-redraw-btn"
                data-action="redraw-detail-card"
                aria-label={copy.redrawCardAria(slot.position, card.title[locale])}
                onClick={handleRedrawClick}
              >
                <RedrawIcon size={16} className="btn__icon-svg--refresh" />
                <span>{copy.redrawDetailCta}</span>
              </button>
            </div>

            <div className="dialog-copy-col">
              <div className="dialog-card-heading">
                <span className="dialog-numeral">{card.numeral}</span>
                <h2 id="card-detail-title" className="dialog-title">
                  {card.title[locale]}
                </h2>
              </div>

              <section aria-labelledby="dialog-keywords-heading">
                <h3 id="dialog-keywords-heading" className="dialog-section-label">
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

              <section aria-labelledby="dialog-meaning-heading">
                <h3 id="dialog-meaning-heading" className="dialog-section-label">
                  {copy.literaryMeaningHeading}
                </h3>
                <p className="literary-description">{card.literaryDescription[locale]}</p>
              </section>

              <section
                className="dialog-modifier-section"
                aria-labelledby="dialog-modifier-heading"
              >
                <div className="dialog-modifier-head">
                  <h3 id="dialog-modifier-heading" className="dialog-section-label">
                    {copy.modifierSectionHeading}
                  </h3>
                  <button
                    type="button"
                    className="modifier-chip modifier-chip--random"
                    data-action="random-modifier"
                    data-card-index={cardIndex}
                    aria-label={copy.modifierRandomAria(card.title[locale])}
                    onClick={() => onRandomModifier(cardIndex)}
                  >
                    ✦ {copy.modifierRandomCta}
                  </button>
                </div>

                <div
                  className="modifier-chip-group"
                  role="group"
                  aria-labelledby="dialog-modifier-heading"
                >
                  {NARRATIVE_MODIFIERS.map((mod) => {
                    const isActive = slot.modifierId === mod.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        className={`modifier-chip ${isActive ? 'modifier-chip--active' : ''}`}
                        data-action="toggle-modifier"
                        data-card-index={cardIndex}
                        data-modifier-id={mod.id}
                        aria-pressed={isActive}
                        onClick={() =>
                          onToggleModifier(cardIndex, isActive ? null : mod.id)
                        }
                      >
                        {mod.label[locale]}
                      </button>
                    );
                  })}
                </div>

                {activeMod ? (
                  <motion.div
                    key={activeMod.id}
                    className="modifier-active-callout"
                    variants={MODIFIER_CALLOUT_VARIANTS}
                    initial="initial"
                    animate="animate"
                  >
                    <span className="modifier-active-label">
                      ✦ {copy.modifierActivePrefix}: {activeMod.label[locale]}
                    </span>
                    <p className="modifier-active-cue">{activeMod.cue[locale]}</p>
                  </motion.div>
                ) : null}
              </section>

              <section aria-labelledby="dialog-hints-heading">
                <div className="dialog-hints-head">
                  <h3 id="dialog-hints-heading" className="dialog-section-label">
                    {copy.discussionHintsHeading}
                  </h3>
                  {onPickCardIcebreaker ? (
                    <button
                      type="button"
                      className="modifier-chip modifier-chip--random dialog-icebreaker-btn"
                      data-action="pick-card-icebreaker"
                      aria-label={copy.cardIcebreakerAria(card.title[locale])}
                      onClick={onPickCardIcebreaker}
                    >
                      ✦ {copy.cardIcebreakerCta}
                    </button>
                  ) : null}
                </div>
                <ol className="hints-list">
                  {card.discussionHints[locale].map((hint, idx) => {
                    const isHighlighted = highlightedPromptIndex === idx;
                    return (
                      <li
                        key={hint}
                        ref={(el) => {
                          if (el) {
                            hintItemRefs.current.set(idx, el);
                          } else {
                            hintItemRefs.current.delete(idx);
                          }
                        }}
                        className={`hint-item ${isHighlighted ? 'hint-item--highlighted' : ''}`}
                        data-icebreaker-highlighted={isHighlighted ? 'true' : undefined}
                      >
                        <span className="hint-number" aria-hidden="true">
                          {idx + 1}.
                        </span>
                        <span className="hint-body">
                          {isHighlighted ? (
                            <span className="hint-highlight-badge">
                              ✦ {copy.cardIcebreakerBadge}
                            </span>
                          ) : null}
                          <span>{hint}</span>
                        </span>
                      </li>
                    );
                  })}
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
              data-action="prev-card"
              aria-label={copy.prevCardLabel}
              title={copy.prevCardLabel}
              onClick={() => onStep(-1)}
            >
              <ChevronLeftIcon size={18} />
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--icon dialog-nav-btn"
              data-action="next-card"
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
