import { AlertTriangle, Loader2, RefreshCw, X } from 'lucide-react'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { cancelMeta, isStale, runMeta } from '../../lib/runner'
import { metaChapter, metaLabel, metaOf } from '../../lib/labels'
import type { Meta } from '../../types/analysis'
import { RepresentationalInspector } from './RepresentationalInspector'
import { InteractiveInspector } from './InteractiveInspector'
import { CompositionalInspector } from './CompositionalInspector'
import { ColourInspector } from './ColourInspector'
import { MaterialityInspector } from './MaterialityInspector'
import { TextInspector } from './TextInspector'
import { AcrossCard } from './AcrossCard'
import { HelpButton } from '../help/HelpButton'
import { TAB_TOPIC } from '../../lib/help'
import { t } from '../../i18n'
import { bookTerm } from '../../i18n/terms'

const EYEBROW: Record<string, string> = {
  representational: 'text-rep', interactive: 'text-int', compositional: 'text-comp', colour: 'text-fg-2', materiality: 'text-fg-2', text: 'text-fg-2',
}

export function Inspector({ entry }: { entry: ImageEntry }) {
  const tab = useStore((s) => s.tab)
  const meta = metaOf(tab)

  return (
    <aside aria-label={t('inspector.aria')} className="w-[380px] shrink-0 border-l border-ink-600 bg-ink-850 p-5 flex flex-col gap-4 overflow-y-auto">
      <div className="flex items-center justify-between -my-1">
        <div className={`eyebrow ${EYEBROW[tab]}`}>{metaLabel(tab)} · {metaChapter(tab)}</div>
        <HelpButton topic={TAB_TOPIC[tab]} label={metaLabel(tab)} />
      </div>
      <RunGate entry={entry} meta={meta}>
        {tab === 'representational' && <RepresentationalInspector entry={entry} />}
        {tab === 'interactive' && <InteractiveInspector entry={entry} />}
        {tab === 'compositional' && <CompositionalInspector entry={entry} />}
        {tab === 'colour' && <ColourInspector entry={entry} />}
        {tab === 'materiality' && <MaterialityInspector entry={entry} />}
        {tab === 'text' && <TextInspector entry={entry} />}
        {meta === tab && <AcrossCard entry={entry} />}
      </RunGate>
    </aside>
  )
}

/** Shows progress, errors and stale results around a metafunction's panel. */
function RunGate({ entry, meta, children }: { entry: ImageEntry; meta: Meta; children: React.ReactNode }) {
  const run = entry.runs[meta]
  const id = entry.meta.image_id

  if (run.state === 'error') {
    return (
      <div role="alert" className="card flex flex-col gap-3 border-bad/40">
        <div className="flex items-center gap-2 font-semibold text-bad"><AlertTriangle className="w-4 h-4" /> {t('inspector.failed')}</div>
        <p className="m-0 text-fg-2">{run.error}</p>
        <button className="btn self-start" onClick={() => runMeta(id, meta)}><RefreshCw className="w-4 h-4" /> {t('inspector.retry')}</button>
      </div>
    )
  }
  if (!run.result) {
    return (
      <div className="card flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-fg-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          {run.state === 'running' ? t('inspector.analysing', { meta: bookTerm(`meta:${meta}`) }) : t('inspector.waiting')}
        </div>
        {run.state === 'running' && (
          <button className="btn min-h-[30px] px-2.5" onClick={() => cancelMeta(id, meta)}><X className="w-4 h-4" /> {t('common.cancel')}</button>
        )}
        {run.state === 'idle' && <button className="btn min-h-[30px] px-2.5" onClick={() => runMeta(id, meta)}>{t('inspector.analyse')}</button>}
      </div>
    )
  }
  return (
    <>
      {run.state === 'running' && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-ink-800 border border-ink-600 px-3 py-2 text-fg-2">
          <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> {t('inspector.updating')}</span>
          <button className="text-fg-3 hover:text-fg" onClick={() => cancelMeta(id, meta)}>{t('common.cancel')}</button>
        </div>
      )}
      {run.state === 'done' && isStale(entry, meta) && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-ink-800 border border-ink-500 px-3 py-2 text-fg-2">
          <span>{t('inspector.stale')}</span>
          <button className="btn min-h-[28px] px-2" onClick={() => runMeta(id, meta)}>{t('inspector.update')}</button>
        </div>
      )}
      {children}
    </>
  )
}
