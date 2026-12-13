import { Loader2, RefreshCw } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../../api/client'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { hasTextChanges, revise, runMeta } from '../../lib/runner'
import type { Meta } from '../../types/analysis'
import { engineNote } from '../../lib/engine'
import { t } from '../../i18n'

export function InterpretationCard({ entry, meta }: { entry: ImageEntry; meta: Meta }) {
  const engine = useStore((s) => s.settings.interpretationLLM)
  const run = entry.runs[meta]
  const revised = entry.revised[meta]
  const llm = useQuery({
    queryKey: ['llm-status'],
    queryFn: async () => (await apiClient.get('/llm/status')).data as { state: string },
    staleTime: 10_000,
  })
  const busy = run.state === 'running' || revised?.state === 'running'
  const raw = revised?.state === 'done' ? revised.text : run.result?.interpretation
  // Model output may carry light Markdown; show it as plain prose.
  const text = raw?.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '')
  const used = revised?.state === 'done' ? revised.engine : (run.result as { interpretation_engine?: string } | null)?.interpretation_engine
  const note = engineNote(used, engine, llm.data?.state === 'ready')
  const id = entry.meta.image_id

  return (
    <section className="card flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.interp.title')}</h2>
        <button
          className="btn min-h-[30px] px-2.5" disabled={busy}
          onClick={() => (revised ? revise(id, meta) : runMeta(id, meta))}
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />} {t('inspector.interp.regenerate')}
        </button>
      </div>
      {revised?.state === 'done' && hasTextChanges(entry, meta) && <div className="text-[12px] text-fg-3">{t('inspector.interp.rewritten')}</div>}
      {revised?.state === 'error' && <div className="text-[12px] text-bad">{t('inspector.interp.rewriteFailed')}</div>}
      <p className={`m-0 serif-text whitespace-pre-line ${busy ? 'opacity-50' : ''}`}>{text || '—'}</p>
      <div className="text-[12px] text-fg-3">{note}</div>
    </section>
  )
}
