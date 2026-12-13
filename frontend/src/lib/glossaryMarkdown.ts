/**
 * The manual's glossary chapter (docs/manual/19-glossary.md), generated from
 * the app's own definitions and page references so the two never differ.
 * Regenerate with `npm run manual:glossary`; a test checks it is current.
 */
import { DEF, NOTE_3RD, PAGES } from './glossaryData'
import { useStore } from '../store/analysisStore'
import type { Lang } from '../i18n/core'
import { t, type MsgKey } from '../i18n'
import { bookTerm, bookTermEn } from '../i18n/terms'

const GROUPS: [MsgKey, string, (k: string) => boolean][] = [
  ['glossary.group.representational', 'glossary-representational', (k) => /^(narrative|conceptual):/.test(k)],
  ['glossary.group.interactive', 'glossary-interactive', (k) => ['demand', 'offer', 'intimate', 'personal', 'social', 'public', 'very_public', 'high', 'eye_level', 'low', 'frontal', 'oblique'].includes(k)],
  ['glossary.group.composition', 'glossary-composition', (k) => /^(centred|polarized):/.test(k)],
  ['glossary.group.colour', 'glossary-colour', (k) => k.startsWith('colour:')],
  ['glossary.group.materiality', 'glossary-materiality', (k) => ['hand', 'recording', 'synthesizing'].includes(k)],
  ['glossary.group.text', 'glossary-text', (k) => ['anchorage', 'relay'].includes(k)],
]

/** How the 3rd edition names the category, where it renames it. */
const RENAMED_3RD: Record<string, () => string> = {
  'narrative:verbal': () => t('glossary.termProcess', { name: bookTerm('verbal', '3rd'), process: bookTerm('process') }),
  'polarized:given_new': () => bookTerm('polarized', '3rd'),
  'polarized:ideal_real': () => bookTerm('polarized', '3rd'),
  'polarized:given_new+ideal_real': () => bookTerm('polarized', '3rd'),
}

/** Term codes of a key: 'polarized:given_new+ideal_real' -> ['given_new', 'ideal_real']; colours keep their prefix. */
function codes(key: string): [string, string[]] {
  const [kind, value] = key.includes(':') ? key.split(':') : ['', key]
  return [kind, value.split('+').map((v) => (kind === 'colour' ? `colour:${v}` : v))]
}

/** "{a} and {b}"; Spanish "y" becomes "e" before an i- sound (Ideal–Real). */
function both(names: string[], lang: Lang): string {
  if (names.length < 2) return names[0]
  const s = t('glossary.both', { a: names[0], b: names[1] })
  return lang === 'es' ? s.replace(/ y (?=[IiÍí]|[Hh][IiÍí])/, ' e ') : s
}

function title(key: string, lang: Lang): string {
  const [kind, cs] = codes(key)
  const name = both(cs.map((c) => bookTerm(c)), lang)
  const word = name.charAt(0).toUpperCase() + name.slice(1)
  return kind && kind !== 'colour' ? `${word} (${bookTerm(kind)})` : word
}

/** The English original shown after a translated title: "transactional", "Given–New and Ideal–Real". */
function original(key: string): string {
  const [, cs] = codes(key)
  const en = cs.map((c) => bookTermEn(c))
  return en.length < 2 ? en[0] : `${en[0]} and ${en[1]}`
}

export function glossaryMarkdown(lang: Lang = 'en'): string {
  // Terms come out in the language set in the store (this runs outside the app).
  useStore.setState((s) => ({ settings: { ...s.settings, language: lang } }))
  const def = DEF[lang]
  const note3 = NOTE_3RD[lang]
  const out = [`# ${t('glossary.title')} {#glossary}`, '', t('glossary.intro'), '']
  for (const [name, id, match] of GROUPS) {
    const keys = Object.keys(def).filter(match)
    if (!keys.length) continue
    out.push(`## ${t(name)} {#${id}}`, '')
    for (const k of keys) {
      const p2 = PAGES['2nd'][k] || '—'
      const p3 = PAGES['3rd'][k] || '—'
      const renamed = RENAMED_3RD[k] ? ` ${t('glossary.renamed', { term: RENAMED_3RD[k]() })}` : ''
      const note = note3[k] ? ` ${note3[k]}` : ''
      const head = lang === 'en' ? `**${title(k, lang)}.**` : `**${title(k, lang)}** (*${original(k)}*).`
      out.push(`${head} ${def[k]}${renamed}${note} ${t('glossary.pages', { p2, p3 })}`, '')
    }
  }
  return out.join('\n').trimEnd() + '\n'
}
