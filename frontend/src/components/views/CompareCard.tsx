import { X } from 'lucide-react'
import type { ImageEntry } from '../../store/analysisStore'
import { summarise } from '../../lib/summary'
import { useBook } from '../../lib/glossary'
import { num, t, tn } from '../../i18n'

const TONE = { representational: 'text-rep', interactive: 'text-int', compositional: 'text-comp' } as const

/** Two images side by side, label by label; differing labels are marked. */
export function CompareCard({ a, b, onClose }: { a: ImageEntry; b: ImageEntry; onClose: () => void }) {
  const { ed } = useBook()
  const fa = summarise(a, ed)
  const fb = Object.fromEntries(summarise(b, ed).map((f) => [f.key, f]))
  const keys = [...fa.map((f) => f.key), ...Object.keys(fb).filter((k) => !fa.some((f) => f.key === k))]
  const byA = Object.fromEntries(fa.map((f) => [f.key, f]))
  const differ = keys.filter((k) => byA[k]?.value !== fb[k]?.value).length

  return (
    <section className="card flex flex-col gap-3" aria-label={t('views.compare.label')}>
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[14px] font-semibold">{tn('views.compare.title', keys.length, { differ: num(differ) })}</h2>
        <button className="text-fg-3 hover:text-fg" aria-label={t('views.compare.close')} onClick={onClose}><X className="w-4 h-4" /></button>
      </div>
      <div className="grid grid-cols-[140px_1fr_1fr] gap-x-4 gap-y-1.5 items-center text-[13px]">
        <span />
        {[a, b].map((e) => (
          <figure key={e.meta.image_id} className="m-0 flex flex-col gap-1">
            <img src={e.url} alt="" className="w-full max-h-48 object-contain rounded border border-ink-600 bg-ink-900" />
            <figcaption className="text-fg-2 truncate">{e.meta.filename}</figcaption>
          </figure>
        ))}
        {keys.map((k) => {
          const x = byA[k], y = fb[k]
          const same = x?.value === y?.value
          const meta = (x ?? y)!.meta
          return [
            <span key={`${k}-l`} className="text-fg-3">{(x ?? y)!.label}</span>,
            ...[x, y].map((f, i) => (
              <span key={`${k}-${i}`} className={`${f ? TONE[meta] : 'text-fg-3'} ${same ? 'opacity-60' : 'font-semibold'}`}>
                {f?.value ?? '—'}
              </span>
            )),
          ]
        })}
      </div>
      <p className="m-0 text-fg-3 text-[12px]">{t('views.compare.note')}</p>
    </section>
  )
}
