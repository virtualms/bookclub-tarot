import { useState } from 'react';
import { DECK_CATALOG } from '../data/decks';
import { getUiCopy } from '../data/i18n';
import type { AlbumDeckFilter, CardId, Locale, TarotCard } from '../domain/types';
import { ArtNouveauFrameSvg } from './artwork/ArtNouveauFrameSvg';
import { CloseIcon, SearchIcon } from './icons/UiIcons';

export interface AlbumViewProps {
  readonly locale: Locale;
  readonly deckFilter: AlbumDeckFilter;
  readonly query: string;
  readonly cards: readonly TarotCard[];
  readonly totalCount: number;
  readonly onDeckFilterChange: (filter: AlbumDeckFilter) => void;
  readonly onQueryChange: (query: string) => void;
  readonly onOpenCard: (cardId: CardId) => void;
  readonly registerAlbumCardRef: (
    cardId: CardId,
    element: HTMLButtonElement | null,
  ) => void;
}

/**
 * Read-only multi-deck collector gallery with deck filter, live search filtering
 * by title, Roman numeral, or literary keyword, canonical ordering, and tactile
 * Art Nouveau collector framing.
 */
export function AlbumView({
  locale,
  deckFilter,
  query,
  cards,
  totalCount,
  onDeckFilterChange,
  onQueryChange,
  onOpenCard,
  registerAlbumCardRef,
}: AlbumViewProps) {
  const [brokenIds, setBrokenIds] = useState<ReadonlySet<CardId>>(() => new Set());
  const copy = getUiCopy(locale);

  const handleImageError = (cardId: CardId) => {
    setBrokenIds((prev) => {
      if (prev.has(cardId)) return prev;
      const next = new Set(prev);
      next.add(cardId);
      return next;
    });
  };

  return (
    <section
      className="album-view"
      data-testid="album-view"
      aria-labelledby="album-heading"
    >
      <div className="album-toolbar">
        <select
          className="deck-select album-deck-filter"
          data-action="filter-album-deck"
          data-testid="album-deck-filter"
          aria-label={copy.albumDeckFilterAria}
          value={deckFilter}
          onChange={(event) => onDeckFilterChange(event.target.value as AlbumDeckFilter)}
        >
          {DECK_CATALOG.map((deck) => (
            <option key={deck.id} value={deck.id}>
              {deck.name[locale]}
            </option>
          ))}
          <option value="all">{copy.albumAllDecksOption}</option>
        </select>

        <div className="album-search">
          <span className="album-search__icon" aria-hidden="true">
            <SearchIcon size={16} />
          </span>
          <input
            type="search"
            className="album-search__input"
            data-testid="album-search"
            aria-label={copy.albumSearchLabel}
            placeholder={copy.albumSearchPlaceholder}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
          {query.length > 0 ? (
            <button
              type="button"
              className="album-search__clear"
              data-action="clear-album-search"
              aria-label={copy.albumClearSearchAria}
              title={copy.albumClearSearchAria}
              onClick={() => onQueryChange('')}
            >
              <CloseIcon size={15} />
            </button>
          ) : null}
        </div>

        <span className="album-count" data-testid="album-count" role="status">
          {copy.albumCountSummary(cards.length, totalCount)}
        </span>
      </div>

      {cards.length === 0 ? (
        <div className="album-empty" data-testid="album-empty" role="status">
          <p className="album-empty__title">{copy.albumEmptyTitle}</p>
          <p className="album-empty__hint">{copy.albumEmptyHint}</p>
          <button
            type="button"
            className="btn btn--secondary"
            data-action="reset-album-filter"
            onClick={() => onQueryChange('')}
          >
            {copy.albumResetFilterCta}
          </button>
        </div>
      ) : (
        <ol className="album-grid" data-testid="album-grid">
          {cards.map((card, idx) => {
            const title = card.title[locale];
            const isBroken = brokenIds.has(card.id);
            return (
              <li key={card.id} className="album-item" data-card-id={card.id}>
                <button
                  ref={(el) => registerAlbumCardRef(card.id, el)}
                  type="button"
                  className="album-card-btn"
                  data-action="open-album-card"
                  data-card-id={card.id}
                  data-theme={card.accentTheme}
                  aria-label={copy.albumCardAria(card.numeral, title)}
                  onClick={() => onOpenCard(card.id)}
                >
                  <span className="album-card-face">
                    <span className="tarot-card-art-wrap">
                      <img
                        className={`tarot-card-img ${isBroken ? 'tarot-card-img--broken' : ''}`}
                        src={card.imagePath}
                        alt={card.visualDescription[locale]}
                        width={600}
                        height={960}
                        loading={idx < 6 ? 'eager' : 'lazy'}
                        decoding="async"
                        onError={() => handleImageError(card.id)}
                      />
                    </span>
                    <span className="tarot-card-scrim" aria-hidden="true" />
                    <ArtNouveauFrameSvg />
                    <span className="tarot-numeral-badge" aria-hidden="true">
                      {card.numeral}
                    </span>
                    <span className="tarot-title-plate" aria-hidden="true">
                      <span className="tarot-card-title">{title}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
