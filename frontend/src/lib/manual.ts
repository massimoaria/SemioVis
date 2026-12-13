/**
 * The user manual, one file per chapter in file-name order, loaded on first
 * use: English in docs/manual/*.md, translations in docs/manual/<lang>/ with
 * the same files and the same {#id} section ids (the app's help buttons open
 * these ids). Pictures: docs/manual/<lang>/img/, else the English ones.
 */
import { blockText, parse, type Block } from './markdown'
import type { Lang } from '../i18n/core'

const ALL = import.meta.glob(['../../../docs/manual/*.md', '../../../docs/manual/*/*.md'], { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
const IMAGES = import.meta.glob(['../../../docs/manual/img/*.{png,jpg}', '../../../docs/manual/*/img/*.{png,jpg}'], { query: '?url', import: 'default', eager: true }) as Record<string, string>
const ROOT = '../../../docs/manual/'

/** The chapter files of a language (English when it has none). */
function filesOf(lang: Lang): string[] {
  const dir = lang === 'en' ? ROOT : `${ROOT}${lang}/`
  const own = Object.keys(ALL).filter((k) => k.startsWith(dir) && !k.slice(dir.length).includes('/')).sort()
  return own.length || lang === 'en' ? own : filesOf('en')
}

export interface Chapter { id: string; title: string; blocks: Block[] }
export interface Section { id: string; title: string; level: number; chapter: string }
export interface Manual { chapters: Chapter[]; sections: Map<string, Section> }
export interface Hit { id: string; chapter: string; title: string; snippet: string }

/** Build the manual from the chapter texts (in order). */
export function buildManual(texts: string[]): Manual {
  const chapters: Chapter[] = []
  const sections = new Map<string, Section>()
  for (const text of texts) {
    const blocks = parse(text)
    const h1 = blocks.find((b) => b.t === 'heading' && b.level === 1)
    if (!h1 || h1.t !== 'heading') continue
    chapters.push({ id: h1.id, title: h1.text, blocks })
    for (const b of blocks) {
      if (b.t === 'heading') sections.set(b.id, { id: b.id, title: b.text, level: b.level, chapter: h1.id })
    }
  }
  return { chapters, sections }
}

const cache = new Map<Lang, Promise<Manual>>()

export function loadManual(lang: Lang = 'en'): Promise<Manual> {
  if (!cache.has(lang)) cache.set(lang, manualTexts(lang).then(buildManual))
  return cache.get(lang)!
}

/** Is the manual available in this language (or only in English)? */
export const hasManual = (lang: Lang) => lang === 'en' || filesOf(lang)[0]?.startsWith(`${ROOT}${lang}/`)

/** URL of a manual image, from its path in the Markdown (img/x.png): the language's own, else the English one. */
export function imageUrl(src: string, lang: Lang = 'en'): string | undefined {
  const rel = src.replace(/^\.\//, '')
  return (lang !== 'en' && IMAGES[`${ROOT}${lang}/${rel}`]) || IMAGES[`${ROOT}${rel}`]
}

/** Sections whose title or text contains every word of the query, titles first. */
export function search(m: Manual, query: string, max = 30): Hit[] {
  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 1)
  if (!words.length) return []
  const hits: (Hit & { score: number })[] = []
  for (const ch of m.chapters) {
    let cur: { id: string; title: string; text: string[] } | null = null
    const flush = () => {
      if (!cur) return
      const body = cur.text.join(' ')
      const hay = (cur.title + ' ' + body).toLowerCase()
      if (words.every((w) => hay.includes(w))) {
        const at = body.toLowerCase().indexOf(words[0])
        const snippet = at < 0 ? body.slice(0, 140) : (at > 40 ? '…' : '') + body.slice(Math.max(0, at - 40), at + 100) + '…'
        const score = words.filter((w) => cur!.title.toLowerCase().includes(w)).length
        hits.push({ id: cur.id, chapter: ch.title, title: cur.title, snippet, score })
      }
    }
    for (const b of ch.blocks) {
      if (b.t === 'heading' && b.level <= 3) { flush(); cur = { id: b.id, title: b.text, text: [] } }
      else cur?.text.push(blockText(b))
    }
    flush()
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, max).map(({ score: _s, ...h }) => h)
}

/** Every chapter's text in a language, for tests and the glossary check. */
export const manualTexts = (lang: Lang = 'en') => Promise.all(filesOf(lang).map((k) => ALL[k]()))
