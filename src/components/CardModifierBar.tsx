import type { ChangeEvent } from 'react';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS } from '../data/positions';
import type { Locale, ModifierId, SlotNumber } from '../domain/types';

export interface CardModifierBarProps {
  readonly cardTitle: string;
  readonly position: SlotNumber;
  readonly index: number;
  readonly locale: Locale;
  readonly modifierId: ModifierId | null;
  readonly onSelect: (index: number, modifierId: ModifierId | null) => void;
  readonly onRandomize: (index: number) => void;
}

export function CardModifierBar({
  cardTitle,
  position,
  index,
  locale,
  modifierId,
  onSelect,
  onRandomize,
}: CardModifierBarProps) {
  const copy = getUiCopy(locale);

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const raw = event.target.value;
    onSelect(index, raw ? (raw as ModifierId) : null);
  };

  return (
    <div className="card-modifier-bar">
      <select
        className={`modifier-select ${modifierId ? 'modifier-select--active' : ''}`}
        data-action="select-modifier"
        data-card-index={index}
        aria-label={copy.modifierSelectAria(position, cardTitle)}
        value={modifierId ?? ''}
        onChange={handleChange}
      >
        <option value="">
          {modifierId ? `— ${copy.modifierClearCta}` : copy.modifierPlaceholder}
        </option>
        {NARRATIVE_MODIFIERS.map((mod) => (
          <option key={mod.id} value={mod.id}>
            {mod.label[locale]}
          </option>
        ))}
      </select>

      <button
        type="button"
        className="modifier-random-btn"
        data-action="random-modifier"
        data-card-index={index}
        aria-label={copy.modifierRandomAria(cardTitle)}
        title={copy.modifierRandomCta}
        onClick={() => onRandomize(index)}
      >
        <span aria-hidden="true">✦</span>
      </button>
    </div>
  );
}
