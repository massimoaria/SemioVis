/**
 * The manual's glossary chapter (docs/manual/19-glossary.md), generated from
 * the app's own definitions and page references so the two never differ.
 * Regenerate with `npm run manual:glossary`; a test checks it is current.
 */
import { DEF, NOTE_3RD, PAGES } from './glossaryData'
import { human } from './labels'
import { useStore } from '../store/analysisStore'
import type { Lang } from '../i18n/core'

const GROUPS: [string, string, (k: string) => boolean][] = [
  ['Representational structures', 'glossary-representational', (k) => /^(narrative|conceptual):/.test(k)],
  ['Interactive meaning', 'glossary-interactive', (k) => ['demand', 'offer', 'intimate', 'personal', 'social', 'public', 'very_public', 'high', 'eye_level', 'low', 'frontal', 'oblique'].includes(k)],
  ['Composition', 'glossary-composition', (k) => /^(centred|polarized):/.test(k)],
  ['Colour', 'glossary-colour', (k) => k.startsWith('colour:')],
  ['Production technology', 'glossary-materiality', (k) => ['hand', 'recording', 'synthesizing'].includes(k)],
  ['Verbal text and image', 'glossary-text', (k) => ['anchorage', 'relay'].includes(k)],
]

const RENAMED_3RD: Record<string, string> = {
  'narrative:verbal': 'speech process', 'polarized:given_new': 'oppositional', 'polarized:ideal_real': 'oppositional',
  'polarized:given_new+ideal_real': 'oppositional',
}

function title(key: string): string {
  const [kind, value] = key.includes(':') ? key.split(':') : ['', key]
  const name = value.split('+').map(human).join(' and ')
  const word = name.charAt(0).toUpperCase() + name.slice(1)
  return kind && kind !== 'colour' ? `${word} (${kind})` : word
}

export function glossaryMarkdown(lang: Lang = 'en'): string {
  // Terms come out in the language set in the store (this runs outside the app).
  useStore.setState((s) => ({ settings: { ...s.settings, language: lang } }))
  const out = [
    '# Glossary {#glossary}',
    '',
    'The categories SemioVis uses, with a one-line definition and the pages of *Reading Images* where each edition defines them. ' +
      'Page numbers are those of the printed books; "—" means that no page is given for that edition (the category may be absent from it).',
    '',
  ]
  for (const [name, id, match] of GROUPS) {
    const keys = Object.keys(DEF).filter(match)
    if (!keys.length) continue
    out.push(`## ${name} {#${id}}`, '')
    for (const k of keys) {
      const p2 = PAGES['2nd'][k] || '—'
      const p3 = PAGES['3rd'][k] || '—'
      const renamed = RENAMED_3RD[k] ? ` In the 3rd edition: *${RENAMED_3RD[k]}*.` : ''
      const note = NOTE_3RD[k] ? ` ${NOTE_3RD[k]}` : ''
      out.push(`**${title(k)}.** ${DEF[k]}${renamed}${note} 2nd ed. ${p2}; 3rd ed. ${p3}.`, '')
    }
  }
  return out.join('\n').trimEnd() + '\n'
}
