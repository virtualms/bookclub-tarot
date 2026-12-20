import type { ModifierId, NarrativeModifier } from '../domain/types';

export const NARRATIVE_MODIFIERS: readonly NarrativeModifier[] = [
  {
    id: 'setting',
    label: {
      it: 'Ambientazione e Atmosfera',
      en: 'Setting & Atmosphere',
    },
    cue: {
      it: 'Orienta l’archetipo sui luoghi, l’epoca, la materia sensoriale e il clima emotivo che avvolgono la vicenda.',
      en: 'Focus this archetype on the places, era, sensory texture, and emotional weather surrounding the story.',
    },
  },
  {
    id: 'character',
    label: {
      it: 'Personaggio e Motivazione',
      en: 'Character & Motivation',
    },
    cue: {
      it: 'Orienta l’archetipo sui desideri confessati o segreti, sulle maschere e sulle contraddizioni di chi abita il libro.',
      en: 'Focus this archetype on the spoken and unspoken desires, masks, and contradictions of the characters.',
    },
  },
  {
    id: 'turning-point',
    label: {
      it: 'Punto di Svolta',
      en: 'Turning Point',
    },
    cue: {
      it: 'Orienta l’archetipo sulla frattura, la scoperta o la scelta irreversibile che devia il corso del racconto.',
      en: 'Focus this archetype on the rupture, revelation, or irreversible choice that bends the narrative arc.',
    },
  },
  {
    id: 'tension',
    label: {
      it: 'Tensione Nascosta',
      en: 'Hidden Tension',
    },
    cue: {
      it: 'Orienta l’archetipo sul sottotesto: i silenzi, i rapporti di forza e i conflitti che covano sotto i dialoghi.',
      en: 'Focus this archetype on the subtext: silences, power dynamics, and conflicts simmering beneath dialogue.',
    },
  },
  {
    id: 'resonance',
    label: {
      it: 'Risonanza ed Eredità',
      en: 'Resonance & Legacy',
    },
    cue: {
      it: 'Orienta l’archetipo sull’eco finale del libro: ciò che lascia irrisolto, trasforma o consegna alla conversazione del gruppo.',
      en: 'Focus this archetype on the book’s lasting echo: what it transforms, leaves open, or hands over to our table.',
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
