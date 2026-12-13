import { Loader2 } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../../api/client'
import { useStore, useCurrent } from '../../store/analysisStore'
import { META_LABEL, metaOf } from '../../lib/labels'
import type { InspectorTab } from '../../types/analysis'
import { Logo } from './Logo'

const TABS: InspectorTab[] = ['representational', 'interactive', 'compositional', 'colour', 'materiality', 'text']
const ACTIVE: Record<InspectorTab, string> = {
  representational: 'bg-rep-soft text-rep', interactive: 'bg-int-soft text-int',
  compositional: 'bg-comp-soft text-comp', colour: 'bg-ink-700 text-fg', materiality: 'bg-ink-700 text-fg',
  text: 'bg-ink-700 text-fg',
}

interface LlmStatus { state: string; download: { done: number; total: number } | null }

export function Header() {
  const tab = useStore((s) => s.tab)
  const view = useStore((s) => s.view)
  const setTab = useStore((s) => s.setTab)
  const setView = useStore((s) => s.setView)
  const engine = useStore((s) => s.settings.interpretationLLM)
  const entry = useCurrent()
  const llm = useQuery({
    queryKey: ['llm-status'],
    queryFn: async () => (await apiClient.get<LlmStatus>('/llm/status')).data,
    refetchInterval: (q) => (q.state.data?.state === 'downloading' || q.state.data?.state === 'starting' ? 1000 : 15000),
  })

  const s = llm.data?.state
  const pill = engine === 'rules' ? { dot: 'bg-fg-3', text: 'Rule-based text' }
    : s === 'ready' ? { dot: 'bg-ok', text: 'Local model ready' }
    : s === 'downloading' && llm.data?.download
      ? { dot: 'bg-rep', text: `Downloading model ${Math.round((100 * llm.data.download.done) / llm.data.download.total)}%` }
    : s === 'starting' ? { dot: 'bg-rep', text: 'Starting local model' }
    : { dot: 'bg-fg-3', text: 'No local model' }

  return (
    <header className="flex flex-wrap items-center gap-4 px-5 py-2.5 border-b border-ink-600 bg-ink-850">
      <div className="flex items-center gap-2.5">
        <Logo />
        <span className="font-serif text-[18px] font-semibold">SemioVis</span>
      </div>
      {entry && <div className="text-fg-3 truncate max-w-[220px]" title={entry.meta.filename}>{entry.meta.filename}</div>}

      <div role="tablist" aria-label="Metafunction" className="flex flex-wrap gap-1 mx-auto bg-ink-900 border border-ink-600 rounded-[10px] p-1">
        {TABS.map((t) => {
          const selected = view === 'analyse' && tab === t
          const run = entry?.runs[metaOf(t)]
          return (
            <button
              key={t} role="tab" aria-selected={selected} onClick={() => setTab(t)}
              className={`rounded-[7px] px-3.5 py-2 inline-flex items-center gap-1.5 ${selected ? `${ACTIVE[t]} font-semibold` : 'text-fg-2 hover:text-fg'}`}
            >
              {META_LABEL[t]}
              {run?.state === 'running' && <Loader2 className="w-3 h-3 animate-spin" aria-label="running" />}
              {run?.state === 'error' && <span className="w-1.5 h-1.5 rounded-full bg-bad" aria-label="failed" />}
            </button>
          )
        })}
      </div>

      <button onClick={() => setView('models')}
        className="flex items-center gap-2 px-2.5 py-1.5 border border-ink-600 rounded-full text-fg-2 hover:text-fg hover:border-ink-500">
        <span className={`w-2 h-2 rounded-full ${pill.dot}`} aria-hidden="true" />{pill.text}
      </button>
      <button className="btn-primary" onClick={() => setView('report')} disabled={!entry}>Export report</button>
    </header>
  )
}
