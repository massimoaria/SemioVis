import { Fragment } from 'react'
import type { Block, Inline } from '../../lib/markdown'
import { imageUrl } from '../../lib/manual'
import { t, lang } from '../../i18n'

/** Renders the manual's Markdown blocks; links to #ids call onLink. */
export function Markdown({ blocks, onLink }: { blocks: Block[]; onLink: (id: string) => void }) {
  return <>{blocks.map((b, i) => <BlockView key={i} b={b} onLink={onLink} />)}</>
}

function Inlines({ xs, onLink }: { xs: Inline[]; onLink: (id: string) => void }) {
  return (
    <>
      {xs.map((x, i) => {
        switch (x.t) {
          case 'text': return <Fragment key={i}>{x.v}</Fragment>
          case 'strong': return <strong key={i} className="text-fg font-semibold"><Inlines xs={x.c} onLink={onLink} /></strong>
          case 'em': return <em key={i}><Inlines xs={x.c} onLink={onLink} /></em>
          case 'code': return <code key={i} className="font-mono text-[0.9em] bg-ink-900 border border-ink-600 rounded px-1">{x.v}</code>
          case 'link':
            if (x.href.startsWith('#')) {
              const id = x.href.slice(1)
              return <a key={i} href={x.href} className="underline decoration-fg-3 hover:text-fg"
                onClick={(e) => { e.preventDefault(); onLink(id) }}><Inlines xs={x.c} onLink={onLink} /></a>
            }
            return /^https?:/.test(x.href)
              ? <a key={i} href={x.href} target="_blank" rel="noreferrer" className="underline decoration-fg-3 hover:text-fg"><Inlines xs={x.c} onLink={onLink} /></a>
              : <Inlines key={i} xs={x.c} onLink={onLink} />
        }
      })}
    </>
  )
}

const HEADING = ['', 'font-serif text-[26px] font-semibold text-fg mb-3', 'font-serif text-[19px] font-semibold text-fg mt-7 mb-2',
  'text-[15px] font-semibold text-fg mt-5 mb-1.5', 'text-[14px] font-semibold text-fg-2 mt-4 mb-1', 'text-[14px] text-fg-2 mt-3', 'text-[14px] text-fg-2 mt-3']

function BlockView({ b, onLink }: { b: Block; onLink: (id: string) => void }) {
  switch (b.t) {
    case 'heading': {
      const H = `h${Math.min(b.level + 1, 6)}` as 'h2'
      return <H id={`m-${b.id}`} className={`${HEADING[b.level]} scroll-mt-4`}><Inlines xs={b.c} onLink={onLink} /></H>
    }
    case 'para': return <p className="text-fg-2 leading-relaxed my-2.5"><Inlines xs={b.c} onLink={onLink} /></p>
    case 'image': {
      const url = imageUrl(b.src, lang())
      return (
        <figure className="my-4">
          {url ? <img src={url} alt={b.alt} className="rounded-lg border border-ink-600 max-w-full" />
               : <div className="rounded-lg border border-dashed border-ink-500 p-6 text-center text-fg-3 text-[12px]">{t('help.picture', { src: b.src })}</div>}
          {b.alt && <figcaption className="text-[12px] text-fg-3 mt-1.5">{b.alt}</figcaption>}
        </figure>
      )
    }
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul'
      return (
        <L className={`${b.ordered ? 'list-decimal' : 'list-disc'} pl-6 my-2.5 space-y-1 text-fg-2 leading-relaxed`}>
          {b.items.map((it, i) => <li key={i}><Inlines xs={it.c} onLink={onLink} />{it.sub && <BlockView b={it.sub} onLink={onLink} />}</li>)}
        </L>
      )
    }
    case 'table':
      return (
        <div className="overflow-x-auto my-3">
          <table className="w-full text-[13px] border-collapse">
            <thead><tr>{b.head.map((c, i) => <th key={i} style={{ textAlign: b.align[i] ?? 'left' }} className="border-b border-ink-500 px-2 py-1.5 text-fg font-semibold align-bottom"><Inlines xs={c} onLink={onLink} /></th>)}</tr></thead>
            <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, i) => <td key={i} style={{ textAlign: b.align[i] ?? 'left' }} className="border-b border-ink-700 px-2 py-1.5 text-fg-2 align-top"><Inlines xs={c} onLink={onLink} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      )
    case 'quote': return <div className="my-3 rounded-lg border-l-2 border-fg-3 bg-ink-800 px-3 py-0.5"><Markdown blocks={b.c} onLink={onLink} /></div>
    case 'code': return <pre className="my-3 overflow-x-auto rounded-lg bg-ink-900 border border-ink-600 p-3 text-[12px] font-mono text-fg-2">{b.v}</pre>
    case 'hr': return <hr className="my-6 border-ink-600" />
  }
}
