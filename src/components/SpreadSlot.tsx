import type { DragEvent } from 'react';
import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { getModifierById } from '../data/positions';
import type { DrawnSlot, Locale, ModifierId, SlotNumber } from '../domain/types';
import { CardModifierBar } from './CardModifierBar';
import { TarotCard } from './TarotCard';
import { ArrowLeftIcon, ArrowRightIcon, RedrawIcon } from './icons/UiIcons';

export interface SpreadSlotProps {
  readonly position: SlotNumber;
  readonly index: number;
  readonly totalDrawn: number;
  readonly slot?: DrawnSlot;
  readonly locale: Locale;
  readonly dealStaggerOrder?: number;
  readonly revealStaggerOrder?: number;
  readonly presentationMode?: boolean;
  readonly isIcebreakerSource?: boolean;
  readonly isDragging?: boolean;
  readonly isDropTarget?: boolean;
  readonly onDrawOne: () => void;
  readonly onOpenCard: (index: number) => void;
  readonly onRevealCard: (index: number) => void;
  readonly onRedrawCard: (index: number) => void;
  readonly onMoveCard: (fromIndex: number, toIndex: number) => void;
  readonly onSelectModifier: (index: number, modifierId: ModifierId | null) => void;
  readonly onRandomModifier: (index: number) => void;
  readonly onDragStartSlot?: (index: number, event: DragEvent<HTMLLIElement>) => void;
  readonly onDragOverSlot?: (index: number, event: DragEvent<HTMLLIElement>) => void;
  readonly onDragLeaveSlot?: (index: number) => void;
  readonly onDropSlot?: (index: number, event: DragEvent<HTMLLIElement>) => void;
  readonly onDragEndSlot?: () => void;
  readonly registerCardButtonRef: (
    index: number,
    element: HTMLButtonElement | null,
  ) => void;
  readonly registerMoveButtonRef?: (
    index: number,
    direction: 'left' | 'right',
    element: HTMLButtonElement | null,
  ) => void;
}

export function SpreadSlot({
  position,
  index,
  totalDrawn,
  slot,
  locale,
  dealStaggerOrder,
  revealStaggerOrder,
  presentationMode = false,
  isIcebreakerSource = false,
  isDragging = false,
  isDropTarget = false,
  onDrawOne,
  onOpenCard,
  onRevealCard,
  onRedrawCard,
  onMoveCard,
  onSelectModifier,
  onRandomModifier,
  onDragStartSlot,
  onDragOverSlot,
  onDragLeaveSlot,
  onDropSlot,
  onDragEndSlot,
  registerCardButtonRef,
  registerMoveButtonRef,
}: SpreadSlotProps) {
  const copy = getUiCopy(locale);

  if (slot) {
    const card = getCardById(slot.cardId);
    const activeMod = slot.modifierId ? getModifierById(slot.modifierId) : null;
    const canReorder = !presentationMode && totalDrawn > 1;
    const canMoveLeft = canReorder && index > 0;
    const canMoveRight = canReorder && index < totalDrawn - 1;
    const showActionRow = !presentationMode && (canReorder || slot.revealed);

    const slotClassName = [
      'spread-slot',
      presentationMode ? 'spread-slot--presentation' : '',
      isIcebreakerSource ? 'spread-slot--icebreaker' : '',
      isDragging ? 'spread-slot--dragging' : '',
      isDropTarget ? 'spread-slot--drop-target' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <li
        className={slotClassName}
        data-slot={position}
        data-icebreaker-source={isIcebreakerSource ? 'true' : undefined}
        draggable={canReorder}
        onDragStart={(event) => onDragStartSlot?.(index, event)}
        onDragOver={(event) => onDragOverSlot?.(index, event)}
        onDragLeave={() => onDragLeaveSlot?.(index)}
        onDrop={(event) => onDropSlot?.(index, event)}
        onDragEnd={() => onDragEndSlot?.()}
      >
        <div className="slot-header">
          <span className="slot-index">0{position}</span>
        </div>

        <TarotCard
          key={slot.cardId}
          card={card}
          position={position}
          modifier={activeMod}
          revealed={slot.revealed}
          index={index}
          locale={locale}
          dealStaggerOrder={dealStaggerOrder}
          revealStaggerOrder={revealStaggerOrder}
          onOpen={onOpenCard}
          onReveal={onRevealCard}
          buttonRef={(el) => registerCardButtonRef(index, el)}
        />

        {presentationMode && slot.revealed && activeMod ? (
          <div className="presentation-lens-wrap">
            <span
              className="presentation-lens-badge"
              data-testid="presentation-lens-badge"
            >
              ✦ {activeMod.label[locale]}
            </span>
          </div>
        ) : null}

        {showActionRow ? (
          <div className="slot-actions-bar">
            {canReorder ? (
              <button
                ref={(el) => registerMoveButtonRef?.(index, 'left', el)}
                type="button"
                className="slot-tool-btn"
                data-action="move-card-left"
                data-card-index={index}
                aria-label={copy.moveCardLeftAria(position)}
                title={copy.moveCardLeftAria(position)}
                disabled={!canMoveLeft}
                onClick={() => onMoveCard(index, index - 1)}
              >
                <ArrowLeftIcon size={16} />
              </button>
            ) : null}

            {slot.revealed ? (
              <button
                type="button"
                className="slot-tool-btn slot-tool-btn--redraw"
                data-action="redraw-card"
                data-card-index={index}
                aria-label={copy.redrawCardAria(position, card.title[locale])}
                title={copy.redrawCardCta}
                onClick={() => onRedrawCard(index)}
              >
                <RedrawIcon size={16} className="btn__icon-svg--refresh" />
              </button>
            ) : null}

            {canReorder ? (
              <button
                ref={(el) => registerMoveButtonRef?.(index, 'right', el)}
                type="button"
                className="slot-tool-btn"
                data-action="move-card-right"
                data-card-index={index}
                aria-label={copy.moveCardRightAria(position)}
                title={copy.moveCardRightAria(position)}
                disabled={!canMoveRight}
                onClick={() => onMoveCard(index, index + 1)}
              >
                <ArrowRightIcon size={16} />
              </button>
            ) : null}
          </div>
        ) : null}

        {!presentationMode && slot.revealed ? (
          <CardModifierBar
            cardTitle={card.title[locale]}
            position={position}
            index={index}
            locale={locale}
            modifierId={slot.modifierId}
            onSelect={onSelectModifier}
            onRandomize={onRandomModifier}
          />
        ) : null}
      </li>
    );
  }

  return (
    <li className="spread-slot" data-slot={position}>
      <div className="slot-header">
        <span className="slot-index">0{position}</span>
      </div>
      <button
        type="button"
        className="empty-slot-btn"
        data-action="draw-from-slot"
        data-slot-position={position}
        aria-label={copy.emptySlotDrawAria(position)}
        onClick={onDrawOne}
      >
        <span className="empty-slot-star" aria-hidden="true">
          ✦
        </span>
      </button>
    </li>
  );
}
