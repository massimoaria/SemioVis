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
import { bookTerm, bookTermEn, hasTerm } from '../i18n/terms'
import { cap } from './labels'
import { lang } from '../i18n'

/** Page reference for a concept, e.g. "pp. 64–66", or "" when unknown. */
export const pageOf = (key: string, ed: Edition) => PAGES[ed][key] ?? ''

/** " (pp. 64–66)" or "". */
export const cite = (key: string, ed: Edition) => (pageOf(key, ed) ? ` (${pageOf(key, ed)})` : '')

/** Definition followed by its page, or the edition's note, in the current language. */
export function gloss(key: string, ed: Edition): string | undefined {
  const l = lang()
  if (ed === '3rd' && NOTE_3RD[l][key]) return NOTE_3RD[l][key]
  const d = DEF[l][key]
  if (!d) return undefined
  const p = pageOf(key, ed)
  return p ? `${d.slice(0, -1)} (${p}).` : d
}

/**
 * A term in the current language and the edition's wording:
 * term('Modality', '3rd') = 'Validity' (English), 'Validità' (Italian).
 * A capitalised word that is not itself a term (e.g. 'Modality') is looked up
 * in lower case and capitalised back.
 */
export function term(word: string, ed: Edition): string {
  if (hasTerm(word)) return bookTerm(word, ed)
  const low = word.toLowerCase()
  const out = bookTerm(low, ed)
  return word[0] !== low[0] ? cap(out) : out
}

/** The English original of term(). */
export const termEn = (word: string, ed: Edition) => (hasTerm(word) ? bookTermEn(word, ed) : bookTermEn(word.toLowerCase(), ed))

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
