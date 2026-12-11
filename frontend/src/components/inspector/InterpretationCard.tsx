import { Loader2, RefreshCw } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../../api/client'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { revise, runMeta } from '../../lib/runner'
import type { Meta } from '../../types/analysis'

const ENGINE_NOTE: Record<string, string> = {
  auto: 'Written by the best engine available: the local model if installed, else a cloud model with a key, else rules.',
  local_llm: 'Written on this computer by the local model · nothing sent online.',
  rules: 'Written from rules on this computer · nothing sent online.',
}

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
  const note = engine === 'auto' && llm.data?.state === 'ready'
    ? ENGINE_NOTE.local_llm
    : ENGINE_NOTE[engine] ?? `Written by ${engine} (cloud): the extracted features and the image are sent to the provider.`
  const id = entry.meta.image_id

  return (
    <section className="card flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[13px] font-semibold">Interpretation</h2>
        <button
          className="btn min-h-[30px] px-2.5" disabled={busy}
          onClick={() => (revised ? revise(id, meta) : runMeta(id, meta))}
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />} Regenerate
        </button>
      </div>
      {revised?.state === 'done' && <div className="text-[12px] text-fg-3">Rewritten after your changes.</div>}
      {revised?.state === 'error' && <div className="text-[12px] text-bad">Could not rewrite the text after your changes.</div>}
      <p className={`m-0 serif-text whitespace-pre-line ${busy ? 'opacity-50' : ''}`}>{text || '—'}</p>
      <div className="text-[12px] text-fg-3">{note}</div>
    </section>
  )
}
