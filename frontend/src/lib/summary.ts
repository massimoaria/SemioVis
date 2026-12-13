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
import { num, t } from '../i18n'
import { bookTerm } from '../i18n/terms'

export interface Fact { key: string; label: string; value: string; meta: Meta }

/** The facts in the current language; keys stay codes (the Corpus table and Compare match on them). */
export function summarise(entry: ImageEntry, ed: Edition): Fact[] {
  const rep = effective(entry, 'representational') as RepresentationalResult | null
  const int = effective(entry, 'interactive') as InteractiveResult | null
  const comp = effective(entry, 'compositional') as CompositionalResult | null
  const facts: Fact[] = []
  const add = (key: string, label: string, value: string, meta: Meta) => facts.push({ key, label, value, meta })
  const cterm = (code: string) => cap(bookTerm(code))

  if (rep) {
    const sub = rep.narrative_subtype ?? rep.conceptual_subtype
    add('structure', t('inspector.structure'),
      `${cterm(rep.structure_type)} · ${sub ? bookTerm(sub, ed) : human(sub)}`, 'representational')
    add('participants', cterm('participants'), num(rep.participants.length), 'representational')
  }
  if (int) {
    add('contact', cterm('contact'), cterm(contactOf(int.faces) ?? 'offer'), 'interactive')
    if (int.main_social_distance) add('distance', cterm('social distance'), cap(human(int.main_social_distance)), 'interactive')
    add('angle', t('inspector.fact.angle'), `${cap(human(int.vertical_angle))} · ${bookTerm(int.horizontal_angle)}`, 'interactive')
    add('validity', term('Modality', ed), `${num(int.modality_score, 2)} (${bookTerm(int.coding_orientation)})`, 'interactive')
  }
  if (comp) {
    add('composition', t('inspector.composition'), comp.composition_type === 'centred'
      ? `${cterm('centred')} · ${human(comp.centred_subtype)}`
      : `${term('Polarized', ed)} · ${(comp.polarization_axes ?? []).map(human).join(' + ') || t('inspector.fact.weakAxes')}`,
    'compositional')
    add('path', cterm('reading path'), cap(human(comp.reading_path.path_shape)), 'compositional')
    const c = comp.colour_profile
    if (c) {
      const w = (v: number | null, lo: string, hi: string) => (v == null ? null : v > 0.66 ? hi : v < 0.33 ? lo : null)
      const words = [
        w(c.value, t('inspector.pole.dark'), t('inspector.pole.light')),
        w(c.saturation, t('inspector.swatch.pale'), t('inspector.fact.saturated')),
        w(c.hue, bookTerm('cool'), bookTerm('warm')),
        w(c.differentiation, t('inspector.fact.restrained'), t('inspector.pole.varied')),
      ].filter(Boolean)
      add('colour', cterm('meta:colour'), words.length ? cap(words.join(', ')) : t('inspector.fact.middling'), 'compositional')
    }
    if (comp.materiality) add('technology', t('inspector.fact.production'), cterm(comp.materiality.technology), 'compositional')
  }
  return facts
}

/** How much of the reading the analyst checked: fields changed, confirmed, edited. */
export function reviewState(entry: ImageEntry): 'edited' | 'confirmed' | 'automatic' {
  if (Object.keys(entry.overrides).length || entry.repEdits) return 'edited'
  if (Object.keys(entry.confirmed).length) return 'confirmed'
  return 'automatic'
}
