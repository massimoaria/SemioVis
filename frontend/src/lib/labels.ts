import type { Meta, InspectorTab } from '../types/analysis'

/** "non_transactional" -> "non-transactional", "eye_level" -> "eye level". */
export function human(v: string | null | undefined): string {
  if (!v) return '—'
  const special: Record<string, string> = {
    non_transactional: 'non-transactional',
    centre_margin: 'centre–margin',
    given_new: 'Given–New',
    ideal_real: 'Ideal–Real',
    very_public: 'very public',
    medium_close: 'medium close',
    medium_long: 'medium long',
    extreme_close_up: 'extreme close-up',
    close_up: 'close-up',
    very_long: 'very long',
    eye_level: 'eye level',
    viewer_power: 'viewer power',
    subject_power: 'subject power',
    linear_lr: 'left → right',
    linear_rl: 'right → left',
    linear_tb: 'top → bottom',
    z_pattern: 'Z pattern',
  }
  return special[v] ?? v.replace(/_/g, ' ')
}

export const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)

export const META_LABEL: Record<InspectorTab, string> = {
  representational: 'Representational',
  interactive: 'Interactive',
  compositional: 'Compositional',
  colour: 'Colour',
}

export const META_CHAPTER: Record<InspectorTab, string> = {
  representational: 'Ch. 2–3',
  interactive: 'Ch. 4–5',
  compositional: 'Ch. 6',
  colour: 'Ch. 5–6',
}

/** Tailwind colour token per metafunction (see tailwind.config.ts). */
export const META_TONE: Record<InspectorTab, 'rep' | 'int' | 'comp' | 'fg'> = {
  representational: 'rep',
  interactive: 'int',
  compositional: 'comp',
  colour: 'fg',
}

export const META_HEX: Record<Meta, string> = {
  representational: '#F0A84B',
  interactive: '#6CB6FF',
  compositional: '#B89CFF',
}

export const METAS: Meta[] = ['representational', 'interactive', 'compositional']
