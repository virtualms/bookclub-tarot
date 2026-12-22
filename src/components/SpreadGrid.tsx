import { useCallback, useEffect, useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { getUiCopy } from '../data/i18n';
import type { CardId, DrawnSlot, Locale, ModifierId, SlotNumber } from '../domain/types';
import { SpreadSlot } from './SpreadSlot';

const SLOTS: readonly SlotNumber[] = [1, 2, 3, 4, 5];

export interface SpreadGridProps {
  readonly locale: Locale;
  readonly drawn: readonly DrawnSlot[];
  readonly dealBatch: ReadonlyMap<CardId, number>;
  readonly revealBatch: ReadonlyMap<CardId, number>;
  readonly presentationMode?: boolean;
  readonly highlightedCardId?: CardId | null;
  readonly onDrawOne: () => void;
  readonly onOpenCard: (index: number) => void;
  readonly onRevealCard: (index: number) => void;
  readonly onRedrawCard: (index: number) => void;
  readonly onReorderCard: (fromIndex: number, toIndex: number) => void;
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
  revealBatch,
  presentationMode = false,
  highlightedCardId = null,
  onDrawOne,
  onOpenCard,
  onRevealCard,
  onRedrawCard,
  onReorderCard,
  onSelectModifier,
  onRandomModifier,
  registerCardButtonRef,
}: SpreadGridProps) {
  const copy = getUiCopy(locale);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);

  const moveButtonRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const pendingMoveFocusRef = useRef<{
    readonly targetIndex: number;
    readonly preferredDir: 'left' | 'right';
  } | null>(null);

  const registerMoveButtonRef = useCallback(
    (index: number, direction: 'left' | 'right', element: HTMLButtonElement | null) => {
      const key = `${index}:${direction}`;
      if (element) {
        moveButtonRefs.current.set(key, element);
      } else {
        moveButtonRefs.current.delete(key);
      }
    },
    [],
  );

  useEffect(() => {
    const pending = pendingMoveFocusRef.current;
    if (!pending) return;
    pendingMoveFocusRef.current = null;

    const { targetIndex, preferredDir } = pending;
    const altDir = preferredDir === 'left' ? 'right' : 'left';
    const preferredBtn = moveButtonRefs.current.get(`${targetIndex}:${preferredDir}`);
    const fallbackBtn = moveButtonRefs.current.get(`${targetIndex}:${altDir}`);

    if (preferredBtn && !preferredBtn.disabled) {
      preferredBtn.focus();
    } else if (fallbackBtn && !fallbackBtn.disabled) {
      fallbackBtn.focus();
    }
  }, [drawn]);

  const handleMoveCard = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (toIndex < 0 || toIndex >= drawn.length || fromIndex === toIndex) {
        return;
      }
      pendingMoveFocusRef.current = {
        targetIndex: toIndex,
        preferredDir: toIndex < fromIndex ? 'left' : 'right',
      };
      onReorderCard(fromIndex, toIndex);
    },
    [drawn.length, onReorderCard],
  );

  const handleDragStartSlot = useCallback(
    (index: number, event: DragEvent<HTMLLIElement>) => {
      if (drawn.length <= 1) return;
      setDraggedIndex(index);
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(index));
    },
    [drawn.length],
  );

  const handleDragOverSlot = useCallback(
    (index: number, event: DragEvent<HTMLLIElement>) => {
      if (draggedIndex === null || draggedIndex === index) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      if (dropTargetIndex !== index) {
        setDropTargetIndex(index);
      }
    },
    [draggedIndex, dropTargetIndex],
  );

  const handleDragLeaveSlot = useCallback((index: number) => {
    setDropTargetIndex((current) => (current === index ? null : current));
  }, []);

  const handleDropSlot = useCallback(
    (targetIndex: number, event: DragEvent<HTMLLIElement>) => {
      event.preventDefault();
      const rawTransfer = event.dataTransfer.getData('text/plain');
      const parsedFrom =
        draggedIndex !== null
          ? draggedIndex
          : rawTransfer !== '' && !Number.isNaN(Number(rawTransfer))
            ? Number(rawTransfer)
            : null;

      setDraggedIndex(null);
      setDropTargetIndex(null);

      if (
        parsedFrom !== null &&
        parsedFrom >= 0 &&
        parsedFrom < drawn.length &&
        parsedFrom !== targetIndex &&
        targetIndex >= 0 &&
        targetIndex < drawn.length
      ) {
        onReorderCard(parsedFrom, targetIndex);
      }
    },
    [draggedIndex, drawn.length, onReorderCard],
  );

  const handleDragEndSlot = useCallback(() => {
    setDraggedIndex(null);
    setDropTargetIndex(null);
  }, []);

  const visibleSlots = presentationMode ? SLOTS.slice(0, drawn.length) : SLOTS;

  return (
    <section className="spread-section" aria-label={copy.spreadRegionLabel}>
      <ol
        className={`spread-grid ${presentationMode ? 'spread-grid--presentation' : ''}`}
        data-card-count={presentationMode ? drawn.length : undefined}
      >
        {visibleSlots.map((position, index) => {
          const slot = drawn[index];
          const dealStaggerOrder = slot ? dealBatch.get(slot.cardId) : undefined;
          const revealStaggerOrder = slot ? revealBatch.get(slot.cardId) : undefined;
          const isIcebreakerSource =
            slot !== undefined &&
            highlightedCardId !== null &&
            slot.cardId === highlightedCardId;
          return (
            <SpreadSlot
              key={position}
              position={position}
              index={index}
              totalDrawn={drawn.length}
              slot={slot}
              locale={locale}
              dealStaggerOrder={dealStaggerOrder}
              revealStaggerOrder={revealStaggerOrder}
              presentationMode={presentationMode}
              isIcebreakerSource={isIcebreakerSource}
              isDragging={draggedIndex === index}
              isDropTarget={dropTargetIndex === index}
              onDrawOne={onDrawOne}
              onOpenCard={onOpenCard}
              onRevealCard={onRevealCard}
              onRedrawCard={onRedrawCard}
              onMoveCard={handleMoveCard}
              onSelectModifier={onSelectModifier}
              onRandomModifier={onRandomModifier}
              onDragStartSlot={handleDragStartSlot}
              onDragOverSlot={handleDragOverSlot}
              onDragLeaveSlot={handleDragLeaveSlot}
              onDropSlot={handleDropSlot}
              onDragEndSlot={handleDragEndSlot}
              registerCardButtonRef={registerCardButtonRef}
              registerMoveButtonRef={registerMoveButtonRef}
            />
          );
        })}
      </ol>
    </section>
  );
}
