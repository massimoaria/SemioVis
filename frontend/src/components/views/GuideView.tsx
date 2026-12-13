import { useEffect, useMemo, useRef, useState } from 'react'
import { Download, Search } from 'lucide-react'
import { loadManual, search, type Manual } from '../../lib/manual'
import { MANUAL_PDF_URL } from '../../lib/help'
import { useHelp } from '../../store/helpStore'
import { Markdown } from '../help/Markdown'
import { t, lang } from '../../i18n'

/** The user manual: contents, search and one chapter at a time. */
export function GuideView() {
  const [manual, setManual] = useState<Manual | null>(null)
  const [query, setQuery] = useState('')
  const target = useHelp((s) => s.guideSection)
  const setTarget = useHelp((s) => s.setGuideSection)
  const [current, setCurrent] = useState<string>('introduction')
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => { loadManual(lang()).then(setManual) }, [])
  useEffect(() => { if (target) { setCurrent(target); setQuery(''); setTarget(null) } }, [target, setTarget])

  const sec = manual?.sections.get(current)
  const chapter = manual?.chapters.find((c) => c.id === (sec?.chapter ?? current)) ?? manual?.chapters[0]
  const hits = useMemo(() => (manual && query.trim() ? search(manual, query) : []), [manual, query])

  useEffect(() => {
    if (!chapter) return
    const el = body.current?.querySelector(`#m-${CSS.escape(current)}`)
    if (el && sec && sec.level > 1) el.scrollIntoView({ block: 'start' })
    else body.current?.scrollTo({ top: 0 })
  }, [chapter, current, sec])

  const open = (id: string) => { setCurrent(id); setQuery('') }

  return (
    <div className="flex-1 flex min-h-0">
      <nav aria-label={t('views.guide.contents')} className="w-[280px] shrink-0 border-r border-ink-600 bg-ink-850 flex flex-col min-h-0">
        <div className="p-4 pb-3 flex flex-col gap-3 border-b border-ink-600">
          <div className="font-serif text-[22px] font-semibold text-fg">{t('views.guide.manual')}</div>
          <label className="relative block">
            <span className="sr-only">{t('views.guide.search')}</span>
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-3" />
            <input className="field pl-8" placeholder={t('views.guide.search')} value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <a className="text-[12px] text-fg-3 hover:text-fg inline-flex items-center gap-1.5" href={MANUAL_PDF_URL} target="_blank" rel="noreferrer">
            <Download className="w-3.5 h-3.5" /> {t('views.guide.pdf')}
          </a>
        </div>
        <div className="flex-1 overflow-y-auto p-2 text-[13px]">
          {manual?.chapters.map((c, n) => {
            const active = c.id === chapter?.id
            const subs = [...manual.sections.values()].filter((s) => s.chapter === c.id && s.level === 2)
            return (
              <div key={c.id}>
                <button onClick={() => open(c.id)}
                  className={`w-full text-left rounded-md px-2 py-1.5 ${active ? 'bg-ink-700 text-fg' : 'text-fg-2 hover:bg-ink-800'}`}>
                  <span className="text-fg-3 tabular-nums mr-1.5">{n + 1}</span>{c.title}
                </button>
                {active && subs.map((s) => (
                  <button key={s.id} onClick={() => open(s.id)}
                    className={`w-full text-left rounded-md pl-7 pr-2 py-1 ${s.id === current ? 'text-fg' : 'text-fg-3 hover:text-fg-2'}`}>
                    {s.title}
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </nav>
      <div ref={body} className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-6">
          {!manual && <p className="text-fg-3">{t('views.guide.loading')}</p>}
          {query.trim() ? (
            <section aria-label={t('views.guide.results')}>
              <h1 className="font-serif text-[22px] font-semibold text-fg mb-3">{t('views.guide.resultsFor', { query: query.trim() })}</h1>
              {hits.length === 0 && <p className="text-fg-3">{t('views.guide.nothing')}</p>}
              <ul className="flex flex-col gap-2">
                {hits.map((h) => (
                  <li key={h.id}>
                    <button onClick={() => open(h.id)} className="card w-full text-left hover:border-ink-500">
                      <div className="text-fg font-medium">{h.title}</div>
                      <div className="text-[12px] text-fg-3">{h.chapter}</div>
                      <div className="text-[13px] text-fg-2 mt-1">{h.snippet}</div>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            chapter && <Markdown blocks={chapter.blocks} onLink={(id) => manual?.sections.has(id) && open(id)} />
          )}
        </div>
      </div>
    </div>
  )
}
