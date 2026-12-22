import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { getModifierById } from '../data/positions';
import type { DrawnSlot, Locale, ModifierId, SlotNumber } from '../domain/types';
import { CardModifierBar } from './CardModifierBar';
import { TarotCard } from './TarotCard';

export interface SpreadSlotProps {
  readonly position: SlotNumber;
  readonly index: number;
  readonly slot?: DrawnSlot;
  readonly locale: Locale;
  readonly dealStaggerOrder?: number;
  readonly onOpenCard: (index: number) => void;
  readonly onSelectModifier: (index: number, modifierId: ModifierId | null) => void;
  readonly onRandomModifier: (index: number) => void;
  readonly registerCardButtonRef: (
    index: number,
    element: HTMLButtonElement | null,
  ) => void;
}

export function SpreadSlot({
  position,
  index,
  slot,
  locale,
  dealStaggerOrder,
  onOpenCard,
  onSelectModifier,
  onRandomModifier,
  registerCardButtonRef,
}: SpreadSlotProps) {
  const copy = getUiCopy(locale);

  if (slot) {
    const card = getCardById(slot.cardId);
    const activeMod = slot.modifierId ? getModifierById(slot.modifierId) : null;

    return (
      <li className="spread-slot" data-slot={position}>
        <div className="slot-header">
          <span className="slot-index">0{position}</span>
          <span className="slot-lens">{copy.slotTitle(position)}</span>
        </div>

        <TarotCard
          key={slot.cardId}
          card={card}
          position={position}
          modifier={activeMod}
          index={index}
          locale={locale}
          dealStaggerOrder={dealStaggerOrder}
          onOpen={onOpenCard}
          buttonRef={(el) => registerCardButtonRef(index, el)}
        />

        <CardModifierBar
          cardTitle={card.title[locale]}
          position={position}
          index={index}
          locale={locale}
          modifierId={slot.modifierId}
          onSelect={onSelectModifier}
          onRandomize={onRandomModifier}
        />
      </li>
    );
  }

  return (
    <li className="spread-slot" data-slot={position}>
      <div className="slot-header">
        <span className="slot-index">0{position}</span>
        <span className="slot-lens">{copy.slotTitle(position)}</span>
      </div>
      <div className="empty-slot-placeholder" aria-label={copy.emptySlotLabel(position)}>
        <span className="empty-slot-star" aria-hidden="true">
          ✦
        </span>
        <p className="empty-slot-cue">{copy.emptySlotCue}</p>
      </div>
    </li>
  );
}
