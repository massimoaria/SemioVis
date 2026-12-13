/**
 * The user manual (docs/manual/*.md, one file per chapter, in file-name
 * order), loaded on first use. Section ids come from the {#id} attributes of
 * the headings; the app's help buttons open these ids.
 */
import { blockText, parse, type Block } from './markdown'

const FILES = import.meta.glob('../../../docs/manual/*.md', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
const IMAGES = import.meta.glob('../../../docs/manual/img/*.{png,jpg}', { query: '?url', import: 'default', eager: true }) as Record<string, string>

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

let cache: Promise<Manual> | null = null

export function loadManual(): Promise<Manual> {
  cache ??= Promise.all(Object.keys(FILES).sort().map((k) => FILES[k]())).then(buildManual)
  return cache
}

/** URL of a manual image, from its path in the Markdown (img/x.png). */
export const imageUrl = (src: string): string | undefined => IMAGES[`../../../docs/manual/${src.replace(/^\.\//, '')}`]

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

/** Every manual file's text, for tests and the glossary check. */
export const manualTexts = () => Promise.all(Object.keys(FILES).sort().map((k) => FILES[k]()))
