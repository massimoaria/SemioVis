import { describe, expect, it } from 'vitest'
import { blockText, inline, parse, plain, slug } from './markdown'
import { buildManual, search } from './manual'

describe('markdown', () => {
  it('reads headings with and without ids', () => {
    const [a, b] = parse('# The workspace {#workspace}\n\n## Layers and *grid*')
    expect(a).toMatchObject({ t: 'heading', level: 1, id: 'workspace', text: 'The workspace' })
    expect(b).toMatchObject({ t: 'heading', level: 2, id: 'layers-and-grid', text: 'Layers and grid' })
  })

  it('reads inline bold, italic, code and links', () => {
    const xs = inline('Click **Export report**, see *Reading Images* or [the editor](#editor) and `CSV`.')
    expect(xs.map((x) => x.t)).toEqual(['text', 'strong', 'text', 'em', 'text', 'link', 'text', 'code', 'text'])
    expect(plain(xs)).toBe('Click Export report, see Reading Images or the editor and CSV.')
    expect(inline('file_name_here stays')).toEqual([{ t: 'text', v: 'file_name_here stays' }])
  })

  it('joins paragraph lines and keeps raw HTML as text', () => {
    const [p] = parse('one\ntwo <b>three</b>')
    expect(p).toEqual({ t: 'para', c: [{ t: 'text', v: 'one two <b>three</b>' }] })
  })

  it('reads lists with continuation lines and one level of nesting', () => {
    const [l] = parse('1. First\n   still first\n2. Second\n   - a\n   - b\n3. Third')
    expect(l.t).toBe('list')
    if (l.t !== 'list') return
    expect(l.ordered).toBe(true)
    expect(l.items.map((i) => plain(i.c))).toEqual(['First still first', 'Second', 'Third'])
    expect(l.items[1].sub && blockText(l.items[1].sub)).toBe('a b')
  })

  it('reads tables, quotes, images and code', () => {
    const md = '| A | B |\n|:--|--:|\n| 1 | **2** |\n\n> **Note.** Careful.\n\n![The stage.](img/04-stage.png)\n\n```\nx = 1\n```\n\n---'
    const bs = parse(md)
    expect(bs.map((b) => b.t)).toEqual(['table', 'quote', 'image', 'code', 'hr'])
    expect(bs[0]).toMatchObject({ align: ['left', 'right'] })
    expect(bs[2]).toEqual({ t: 'image', alt: 'The stage.', src: 'img/04-stage.png' })
  })

  it('slugs like pandoc for plain titles', () => {
    expect(slug('Given–New and Ideal–Real')).toBe('givennew-and-idealreal')
  })
})

describe('manual', () => {
  const m = buildManual([
    '# Intro {#introduction}\n\nWhat SemioVis does.\n\n## Privacy {#privacy}\n\nNothing leaves the computer.',
    '# Reliability {#reliability}\n\n## Krippendorff alpha {#alpha}\n\nAlpha with an interval.',
  ])

  it('indexes chapters and sections', () => {
    expect(m.chapters.map((c) => c.id)).toEqual(['introduction', 'reliability'])
    expect(m.sections.get('alpha')).toMatchObject({ chapter: 'reliability', level: 2 })
  })

  it('searches section text, titles first', () => {
    expect(search(m, 'computer')[0]).toMatchObject({ id: 'privacy', chapter: 'Intro' })
    expect(search(m, 'alpha')[0].id).toBe('alpha')
    expect(search(m, 'x')).toEqual([])
  })
})
