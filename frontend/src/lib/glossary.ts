/**
 * The book the app follows: Kress & van Leeuwen, Reading Images, 2nd ed.
 * (2006) or 3rd ed. (2021). Each category has a one-line definition and the
 * pages where each edition defines it (2nd ed. checked against its index;
 * 3rd ed. against its index and body text).
 *
 * The 3rd edition renames modality "validity", the polarized composition
 * "oppositional" and the verbal process a "speech" process, and drops circular
 * as a type of composition. Both define the "event" (a Goal without an Actor).
 */
import { useStore } from '../store/analysisStore'
import type { Edition } from '../types/analysis'
import { DEF, NOTE_3RD, PAGES } from './glossaryData'

/** Page reference for a concept, e.g. "pp. 64–66", or "" when unknown. */
export const pageOf = (key: string, ed: Edition) => PAGES[ed][key] ?? ''

/** " (pp. 64–66)" or "". */
export const cite = (key: string, ed: Edition) => (pageOf(key, ed) ? ` (${pageOf(key, ed)})` : '')

/** Definition followed by its page, or the edition's note. */
export function gloss(key: string, ed: Edition): string | undefined {
  if (ed === '3rd' && NOTE_3RD[key]) return NOTE_3RD[key]
  const d = DEF[key]
  if (!d) return undefined
  const p = pageOf(key, ed)
  return p ? `${d.slice(0, -1)} (${p}).` : d
}

const RENAMES_3RD: Record<string, string> = {
  Modality: 'Validity', modality: 'validity',
  Polarized: 'Oppositional', polarized: 'oppositional',
  verbal: 'speech', Verbal: 'Speech',
}

/** A term in the edition's wording: term('Modality', '3rd') = 'Validity'. */
export const term = (word: string, ed: Edition) => (ed === '3rd' ? RENAMES_3RD[word] ?? word : word)

/** Edition-aware helpers for components. */
export function useBook() {
  const ed = useStore((s) => s.settings.edition)
  return {
    ed,
    t: (w: string) => term(w, ed),
    cite: (k: string) => cite(k, ed),
    gloss: (k: string) => gloss(k, ed),
  }
}
