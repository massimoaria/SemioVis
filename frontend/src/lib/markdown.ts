/**
 * A small Markdown parser for the user manual (docs/manual). It reads only the
 * subset the manual uses, in Pandoc's syntax so the same files make the PDF:
 * headings with {#id}, paragraphs, bullet and numbered lists (one level of
 * nesting), pipe tables, block quotes, fenced code, horizontal rules, images
 * on a line of their own, and inline bold, italic, code and links. Raw HTML is
 * shown as text, never interpreted.
 */

export type Inline =
  | { t: 'text'; v: string }
  | { t: 'strong'; c: Inline[] }
  | { t: 'em'; c: Inline[] }
  | { t: 'code'; v: string }
  | { t: 'link'; href: string; c: Inline[] }

export interface ListItem { c: Inline[]; sub?: Block }

export type Block =
  | { t: 'heading'; level: number; id: string; c: Inline[]; text: string }
  | { t: 'para'; c: Inline[] }
  | { t: 'image'; src: string; alt: string }
  | { t: 'list'; ordered: boolean; items: ListItem[] }
  | { t: 'table'; head: Inline[][]; rows: Inline[][][]; align: ('left' | 'right' | 'center' | null)[] }
  | { t: 'quote'; c: Block[] }
  | { t: 'code'; v: string }
  | { t: 'hr' }

/** Kebab-case id from heading text, as Pandoc makes it (simplified). */
export function slug(s: string): string {
  return s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
}

// ------------------------------------------------------------------ inline

const INLINE = /(\*\*([^*]+?)\*\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)\s]+)\))|(\*([^*\s][^*]*?)\*)|(\b_([^_]+?)_\b)/

export function inline(src: string): Inline[] {
  const out: Inline[] = []
  let rest = src
  while (rest) {
    const m = INLINE.exec(rest)
    if (!m) { out.push({ t: 'text', v: rest }); break }
    if (m.index > 0) out.push({ t: 'text', v: rest.slice(0, m.index) })
    if (m[1]) out.push({ t: 'strong', c: inline(m[2]) })
    else if (m[3]) out.push({ t: 'code', v: m[4] })
    else if (m[5]) out.push({ t: 'link', href: m[7], c: inline(m[6]) })
    else if (m[8]) out.push({ t: 'em', c: inline(m[9]) })
    else if (m[10]) out.push({ t: 'em', c: inline(m[11]) })
    rest = rest.slice(m.index + m[0].length)
  }
  return merge(out)
}

function merge(xs: Inline[]): Inline[] {
  const out: Inline[] = []
  for (const x of xs) {
    const last = out[out.length - 1]
    if (x.t === 'text' && last?.t === 'text') last.v += x.v
    else out.push(x)
  }
  return out
}

/** Plain text of inline content, for search and heading titles. */
export function plain(xs: Inline[]): string {
  return xs.map((x) => (x.t === 'text' || x.t === 'code' ? x.v : plain(x.c))).join('')
}

// ------------------------------------------------------------------ blocks

const HEADING = /^(#{1,6})\s+(.*?)\s*(?:\{#([\w-]+)\})?\s*$/
const BULLET = /^(\s*)[-*+]\s+(.*)$/
const NUMBER = /^(\s*)\d+[.)]\s+(.*)$/
const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/
const TABLE_SEP = /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())

export function parse(md: string): Block[] {
  const lines = md.replace(/\r\n?/g, '\n').split('\n')
  const out: Block[] = []
  let i = 0
  const blank = (l: string | undefined) => l === undefined || !l.trim()
  while (i < lines.length) {
    const line = lines[i]
    if (blank(line)) { i++; continue }
    let m: RegExpExecArray | null
    if (line.startsWith('```')) {
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++])
      i++
      out.push({ t: 'code', v: body.join('\n') })
    } else if ((m = HEADING.exec(line))) {
      const text = plain(inline(m[2]))
      out.push({ t: 'heading', level: m[1].length, id: m[3] ?? slug(text), c: inline(m[2]), text })
      i++
    } else if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      out.push({ t: 'hr' }); i++
    } else if ((m = IMAGE.exec(line.trim())) && blank(lines[i + 1])) {
      out.push({ t: 'image', alt: m[1], src: m[2] }); i++
    } else if (line.startsWith('>')) {
      const body: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) body.push(lines[i++].replace(/^>\s?/, ''))
      out.push({ t: 'quote', c: parse(body.join('\n')) })
    } else if (line.trim().startsWith('|') && TABLE_SEP.test(lines[i + 1] ?? '')) {
      const head = cells(line).map(inline)
      const align = cells(lines[i + 1]).map((c) =>
        c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : null)
      i += 2
      const rows: Inline[][][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]).map(inline))
      out.push({ t: 'table', head, rows, align })
    } else if (BULLET.test(line) || NUMBER.test(line)) {
      const r = list(lines, i)
      out.push(r.block); i = r.next
    } else {
      const body: string[] = []
      while (i < lines.length && !blank(lines[i]) && !HEADING.test(lines[i]) && !lines[i].startsWith('>')
             && !lines[i].startsWith('```') && !(body.length && (BULLET.test(lines[i]) || NUMBER.test(lines[i])))) {
        body.push(lines[i++].trim())
      }
      out.push({ t: 'para', c: inline(body.join(' ')) })
    }
  }
  return out
}

function list(lines: string[], start: number): { block: Block; next: number } {
  const first = BULLET.exec(lines[start]) ?? NUMBER.exec(lines[start])!
  const indent = first[1].length
  const ordered = !BULLET.test(lines[start])
  const items: ListItem[] = []
  let i = start
  while (i < lines.length) {
    const l = lines[i]
    const m = (ordered ? NUMBER : BULLET).exec(l)
    if (m && m[1].length === indent) {
      const text = [m[2]]
      i++
      // continuation lines (indented, not a list marker)
      while (i < lines.length && lines[i].trim() && /^\s+/.test(lines[i]) && !BULLET.test(lines[i]) && !NUMBER.test(lines[i])) {
        text.push(lines[i++].trim())
      }
      const item: ListItem = { c: inline(text.join(' ')) }
      const nested = lines[i] !== undefined ? BULLET.exec(lines[i]) ?? NUMBER.exec(lines[i]) : null
      if (nested && nested[1].length > indent) {
        const r = list(lines, i)
        item.sub = r.block
        i = r.next
      }
      items.push(item)
      // a blank line between items keeps the list going
      if (!lines[i]?.trim() && lines[i + 1] && (ordered ? NUMBER : BULLET).exec(lines[i + 1])?.[1].length === indent) i++
    } else break
  }
  return { block: { t: 'list', ordered, items }, next: i }
}

/** Plain text of a block, for search. */
export function blockText(b: Block): string {
  switch (b.t) {
    case 'heading': return b.text
    case 'para': return plain(b.c)
    case 'image': return b.alt
    case 'list': return b.items.map((it) => plain(it.c) + (it.sub ? ' ' + blockText(it.sub) : '')).join(' ')
    case 'table': return [...b.head, ...b.rows.flat()].map(plain).join(' ')
    case 'quote': return b.c.map(blockText).join(' ')
    case 'code': return b.v
    default: return ''
  }
}
