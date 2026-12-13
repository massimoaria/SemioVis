import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, BookOpen, X } from 'lucide-react'
import { useHelp } from '../../store/helpStore'
import { useStore } from '../../store/analysisStore'
import { loadManual, type Manual } from '../../lib/manual'
import { Markdown } from './Markdown'
import { t, lang } from '../../i18n'

/** Side panel with the manual chapter that holds the requested section. */
export function HelpPanel() {
  const section = useHelp((s) => s.section)
  const { show, close, setGuideSection } = useHelp()
  const setView = useStore((s) => s.setView)
  const [manual, setManual] = useState<Manual | null>(null)
  const [history, setHistory] = useState<string[]>([])
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => { if (section && !manual) loadManual(lang()).then(setManual) }, [section, manual])
  useEffect(() => { if (!section) setHistory([]) }, [section])
  useEffect(() => {
    if (!section) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [section, close])

  const sec = section && manual ? manual.sections.get(section) : undefined
  const chapter = sec && manual ? manual.chapters.find((c) => c.id === sec.chapter) : undefined

  useEffect(() => {
    if (!chapter || !section) return
    const el = body.current?.querySelector(`#m-${CSS.escape(section)}`)
    if (el && sec?.level !== 1) el.scrollIntoView({ block: 'start' })
    else body.current?.scrollTo({ top: 0 })
  }, [chapter, section, sec?.level])

  if (!section) return null
  const go = (id: string) => { setHistory((h) => [...h, section]); show(id) }
  const back = () => { const prev = history[history.length - 1]; setHistory((h) => h.slice(0, -1)); if (prev) show(prev) }

  return (
    <div role="dialog" aria-label={t('help.title')} className="fixed inset-y-0 right-0 z-40 w-[520px] max-w-[90vw] flex flex-col bg-ink-850 border-l border-ink-500 shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-600">
        {history.length > 0 && <button className="btn min-h-[28px] px-2" onClick={back} aria-label={t('help.back')}><ArrowLeft className="w-4 h-4" /></button>}
        <div className="eyebrow flex-1">{chapter ? t('help.titleChapter', { chapter: chapter.title }) : t('help.title')}</div>
        <button className="btn min-h-[28px] px-2.5" onClick={() => { setGuideSection(section); setView('guide'); close() }}>
          <BookOpen className="w-4 h-4" /> {t('help.openManual')}
        </button>
        <button className="btn min-h-[28px] px-2" onClick={close} aria-label={t('help.close')}><X className="w-4 h-4" /></button>
      </div>
      <div ref={body} className="flex-1 overflow-y-auto px-6 py-5">
        {!manual && <p className="text-fg-3">{t('help.loading')}</p>}
        {manual && !chapter && <p className="text-fg-3">{t('help.notFound')}</p>}
        {chapter && <Markdown blocks={chapter.blocks} onLink={(id) => (manual!.sections.has(id) ? go(id) : undefined)} />}
      </div>
    </div>
  )
}
