import { describe, expect, it } from 'vitest'
import { buildManual, hasManual, imageUrl, manualTexts } from './manual'
import { HELP_TOPICS } from './help'
import { glossaryMarkdown } from './glossaryMarkdown'
import { parse, type Block } from './markdown'

const texts = await manualTexts()
const manual = buildManual(texts)

const images = (bs: Block[]): string[] => bs.flatMap((b) => (b.t === 'image' ? [b.src] : b.t === 'quote' ? images(b.c) : []))
const links = (md: string) => [...md.matchAll(/\]\(#([\w-]+)\)/g)].map((m) => m[1])

describe('user manual (docs/manual)', () => {
  it('has every section the app opens', () => {
    const missing = HELP_TOPICS.filter((t) => !manual.sections.has(t))
    expect(missing).toEqual([])
  })

  it('has unique section ids and no broken internal links', () => {
    const ids = texts.flatMap((t) => parse(t).filter((b) => b.t === 'heading').map((b) => (b as { id: string }).id))
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
    const broken = texts.flatMap(links).filter((id) => !manual.sections.has(id))
    expect(broken).toEqual([])
  })

  it('has every picture it shows', () => {
    const missing = manual.chapters.flatMap((c) => images(c.blocks)).filter((src) => !imageUrl(src))
    expect(missing).toEqual([])
  })

  it('has a current glossary (npm run manual:glossary)', () => {
    expect(texts.find((t) => t.startsWith('# Glossary'))).toBe(glossaryMarkdown())
  })
})

describe('translated manuals (docs/manual/<lang>)', () => {
  const ids = (m: typeof manual) => [...m.sections.keys()].sort()
  for (const lang of ['it', 'fr', 'es'] as const) {
    it.runIf(hasManual(lang))(`${lang}: same sections and links as English, pictures, current glossary`, async () => {
      const tx = await manualTexts(lang)
      const m = buildManual(tx)
      expect(ids(m)).toEqual(ids(manual))
      expect(tx.flatMap(links).filter((id) => !m.sections.has(id))).toEqual([])
      expect(m.chapters.flatMap((c) => images(c.blocks)).filter((src) => !imageUrl(src, lang))).toEqual([])
      expect(tx[tx.length - 1]).toBe(glossaryMarkdown(lang))
    })
  }
})
