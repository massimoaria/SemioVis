/**
 * The reading of one image in a few labels, after the analyst's review:
 * shared by the "Across metafunctions" card, the Corpus table and its CSV.
 */
import type { ImageEntry } from '../store/analysisStore'
import type {
  CompositionalResult, Edition, InteractiveResult, Meta, RepresentationalResult,
} from '../types/analysis'
import { effective } from './effective'
import { contactOf } from './review'
import { cap, human } from './labels'
import { term } from './glossary'

export interface Fact { key: string; label: string; value: string; meta: Meta }

export function summarise(entry: ImageEntry, ed: Edition): Fact[] {
  const rep = effective(entry, 'representational') as RepresentationalResult | null
  const int = effective(entry, 'interactive') as InteractiveResult | null
  const comp = effective(entry, 'compositional') as CompositionalResult | null
  const facts: Fact[] = []
  const add = (key: string, label: string, value: string, meta: Meta) => facts.push({ key, label, value, meta })

  if (rep) {
    add('structure', 'Structure',
      `${cap(rep.structure_type)} · ${term(human(rep.narrative_subtype ?? rep.conceptual_subtype), ed)}`, 'representational')
    add('participants', 'Participants', String(rep.participants.length), 'representational')
  }
  if (int) {
    add('contact', 'Contact', cap(contactOf(int.faces) ?? 'offer'), 'interactive')
    if (int.main_social_distance) add('distance', 'Social distance', cap(human(int.main_social_distance)), 'interactive')
    add('angle', 'Angle', `${cap(human(int.vertical_angle))} · ${int.horizontal_angle}`, 'interactive')
    add('validity', term('Modality', ed), `${int.modality_score.toFixed(2)} (${int.coding_orientation})`, 'interactive')
  }
  if (comp) {
    add('composition', 'Composition', comp.composition_type === 'centred'
      ? `Centred · ${human(comp.centred_subtype)}`
      : `${term('Polarized', ed)} · ${(comp.polarization_axes ?? []).map(human).join(' + ') || 'weak axes'}`,
    'compositional')
    add('path', 'Reading path', cap(human(comp.reading_path.path_shape)), 'compositional')
    const c = comp.colour_profile
    if (c) {
      const w = (v: number | null, lo: string, hi: string) => (v == null ? null : v > 0.66 ? hi : v < 0.33 ? lo : null)
      const words = [w(c.value, 'dark', 'light'), w(c.saturation, 'pale', 'saturated'), w(c.hue, 'cool', 'warm'),
        w(c.differentiation, 'restrained palette', 'varied palette')].filter(Boolean)
      add('colour', 'Colour', words.length ? cap(words.join(', ')) : 'Middling on every scale', 'compositional')
    }
    if (comp.materiality) add('technology', 'Production', cap(comp.materiality.technology), 'compositional')
  }
  return facts
}

/** How much of the reading the analyst checked: fields changed, confirmed, edited. */
export function reviewState(entry: ImageEntry): 'edited' | 'confirmed' | 'automatic' {
  if (Object.keys(entry.overrides).length || entry.repEdits) return 'edited'
  if (Object.keys(entry.confirmed).length) return 'confirmed'
  return 'automatic'
}
