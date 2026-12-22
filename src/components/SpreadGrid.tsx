import { getUiCopy } from '../data/i18n';
import type { CardId, DrawnSlot, Locale, ModifierId, SlotNumber } from '../domain/types';
import { SpreadSlot } from './SpreadSlot';

const SLOTS: readonly SlotNumber[] = [1, 2, 3, 4, 5];

export interface SpreadGridProps {
  readonly locale: Locale;
  readonly drawn: readonly DrawnSlot[];
  readonly dealBatch: ReadonlyMap<CardId, number>;
  readonly onOpenCard: (index: number) => void;
  readonly onSelectModifier: (index: number, modifierId: ModifierId | null) => void;
  readonly onRandomModifier: (index: number) => void;
  readonly registerCardButtonRef: (
    index: number,
    element: HTMLButtonElement | null,
  ) => void;
}

export function SpreadGrid({
  locale,
  drawn,
  dealBatch,
  onOpenCard,
  onSelectModifier,
  onRandomModifier,
  registerCardButtonRef,
}: SpreadGridProps) {
  const copy = getUiCopy(locale);

  return (
    <section className="spread-section" aria-label={copy.spreadRegionLabel}>
      <ol className="spread-grid">
        {SLOTS.map((position, index) => {
          const slot = drawn[index];
          const dealStaggerOrder = slot ? dealBatch.get(slot.cardId) : undefined;
          return (
            <SpreadSlot
              key={position}
              position={position}
              index={index}
              slot={slot}
              locale={locale}
              dealStaggerOrder={dealStaggerOrder}
              onOpenCard={onOpenCard}
              onSelectModifier={onSelectModifier}
              onRandomModifier={onRandomModifier}
              registerCardButtonRef={registerCardButtonRef}
            />
          );
        })}
      </ol>
    </section>
  );
}
