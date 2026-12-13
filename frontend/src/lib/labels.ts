import type { Meta, InspectorTab } from '../types/analysis'
import { bookTerm } from '../i18n/terms'
import { t } from '../i18n'

/** A code in words: the book's term in English in every language, "non_transactional" -> "non-transactional". */
export function human(v: string | null | undefined): string {
  if (!v) return '—'
  return bookTerm(v)
}

export const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)

/** Tab name: Representational, Interactive … (English in every language: the book's terms). */
export const metaLabel = (tab: InspectorTab) => cap(bookTerm(`meta:${tab}`))

/** The analysis run that feeds a tab: colour, materiality and verbal text come with the compositional one. */
export const metaOf = (tab: InspectorTab): Meta =>
  tab === 'colour' || tab === 'materiality' || tab === 'text' ? 'compositional' : tab

const CHAPTERS: Record<InspectorTab, string> = {
  representational: '2–3', interactive: '4–5', compositional: '6', colour: '5–7', materiality: '7', text: '6',
}
/** "Ch. 2–3" / "Cap. 2–3" */
export const metaChapter = (tab: InspectorTab) => t('common.chapter', { n: CHAPTERS[tab] })

/** Tailwind colour token per metafunction (see tailwind.config.ts). */
export const META_TONE: Record<InspectorTab, 'rep' | 'int' | 'comp' | 'fg'> = {
  representational: 'rep',
  interactive: 'int',
  compositional: 'comp',
  colour: 'fg',
  materiality: 'fg',
  text: 'fg',
}

export const META_HEX: Record<Meta, string> = {
  representational: '#F0A84B',
  interactive: '#6CB6FF',
  compositional: '#B89CFF',
}

export const METAS: Meta[] = ['representational', 'interactive', 'compositional']
