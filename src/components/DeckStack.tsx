import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { DeckStackVisual, Locale } from '../domain/types';
import { CARD_HOVER_SPRING, DECK_SHUFFLE_KEYFRAMES } from '../motion/presets';

export interface DeckStackProps {
  readonly deck: DeckStackVisual;
  readonly locale: Locale;
  readonly drawnCount: number;
  readonly shuffleVersion: number;
  readonly onDrawOne: () => void;
}

/**
 * Interactive tabletop Tarot deck stack positioned beside the spread slots.
 * Renders the active deck's dedicated card back artwork with graceful broken-image
 * fallback and plays a non-blocking GPU riffle animation on reshuffle or deck switch.
 */
export function DeckStack({
  deck,
  locale,
  drawnCount,
  shuffleVersion,
  onDrawOne,
}: DeckStackProps) {
  const copy = getUiCopy(locale);
  const prefersReducedMotion = useReducedMotion();
  const [backBroken, setBackBroken] = useState(false);

  useEffect(() => {
    setBackBroken(false);
  }, [deck.cardBackImagePath]);

  const isFull = drawnCount >= MAX_SPREAD_CARDS;
  const shouldAnimateShuffle = shuffleVersion > 0 && !prefersReducedMotion;
  const deckLabel = isFull ? copy.deckLimitReached : copy.drawCardAria;

  return (
    <aside
      className="deck-station"
      data-testid="deck-station"
      data-deck-id={deck.id}
      aria-label={copy.deckHeading}
    >
      <div className="slot-header">
        <span className="slot-index deck-station__heading">{copy.deckHeading}</span>
      </div>

      <motion.button
        type="button"
        className="deck-stack-btn"
        data-action="draw-one"
        data-shuffle-version={shuffleVersion}
        aria-label={deckLabel}
        title={deckLabel}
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
            className={`deck-stack-img ${backBroken ? 'tarot-card-img--broken' : ''}`}
            src={deck.cardBackImagePath}
            alt={deck.deckBackAlt[locale]}
            width={600}
            height={960}
            decoding="async"
            onError={() => setBackBroken(true)}
          />
        </motion.span>
      </motion.button>
    </aside>
  );
}
