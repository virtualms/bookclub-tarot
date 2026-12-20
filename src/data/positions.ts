import type { ModifierId, NarrativeModifier } from '../domain/types';

export const NARRATIVE_MODIFIERS: readonly NarrativeModifier[] = [
  {
    id: 'setting',
    label: {
      it: 'Ambientazione e Atmosfera',
      en: 'Setting & Atmosphere',
    },
    cue: {
      it: 'Osserva questa carta attraverso il mondo narrativo, il tono e il clima emotivo del libro.',
      en: 'Read this card through the story world, tone, and emotional climate of the book.',
    },
  },
  {
    id: 'character',
    label: {
      it: 'Personaggio e Motivazione',
      en: 'Character & Motivation',
    },
    cue: {
      it: 'Collega questa carta ai desideri, alle maschere e alle contraddizioni di chi guida la storia.',
      en: 'Connect this card to the desires, masks, and contradictions driving the characters.',
    },
  },
  {
    id: 'turning-point',
    label: {
      it: 'Punto di Svolta',
      en: 'Turning Point',
    },
    cue: {
      it: 'Usa questa carta per indagare la scelta o l’evento che cambia per sempre la rotta narrativa.',
      en: 'Use this card to explore the choice or revelation that permanently alters the plot.',
    },
  },
  {
    id: 'tension',
    label: {
      it: 'Tensione Nascosta',
      en: 'Hidden Tension',
    },
    cue: {
      it: 'Leggi questa carta cercando il sottotesto, il non detto e i conflitti sotto la superficie.',
      en: 'Read this card looking for subtext, silences, and conflicts simmering beneath the surface.',
    },
  },
  {
    id: 'resonance',
    label: {
      it: 'Risonanza ed Eredità',
      en: 'Resonance & Legacy',
    },
    cue: {
      it: 'Rifletti su ciò che resta nel lettore dopo l’ultima pagina e apre il dibattito del club.',
      en: 'Reflect on what lingers after the final page and opens lasting book club conversation.',
    },
  },
] as const;

export const NARRATIVE_MODIFIERS_BY_ID: Readonly<Record<ModifierId, NarrativeModifier>> =
  Object.fromEntries(NARRATIVE_MODIFIERS.map((mod) => [mod.id, mod])) as Record<
    ModifierId,
    NarrativeModifier
  >;

export function getModifierById(id: ModifierId): NarrativeModifier {
  return NARRATIVE_MODIFIERS_BY_ID[id];
}
