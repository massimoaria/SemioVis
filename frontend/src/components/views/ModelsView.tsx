import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Download, Loader2, X } from 'lucide-react'
import { apiClient } from '../../api/client'
import { errorText } from '../../lib/runner'
import { HelpButton } from '../help/HelpButton'

interface LlmStatus {
  state: 'idle' | 'downloading' | 'starting' | 'ready' | 'error'
  error: string
  server_available: boolean
  selected: string | null
  recommended: string
  ram_gb: number
  variants: { id: string; label: string; size: number; installed: boolean }[]
  download: { variant: string; done: number; total: number; error: string } | null
}

const VISION = [
  ['objects', 'Objects and participants', 'YOLOX-s · Apache-2.0'],
  ['persons', 'People and body pose', 'RTMO-s · Apache-2.0'],
  ['faces', 'Faces and head pose', 'YuNet · MIT'],
  ['emotions', 'Facial expressions', 'FER+ · MIT'],
  ['depth', 'Depth', 'MiDaS v2.1 small · MIT'],
  ['text', 'Verbal text (OCR)', 'PP-OCRv6 small · Apache-2.0'],
  ['saliency', 'Learned saliency (optional)', 'UNISAL · Apache-2.0'],
]

const gb = (b: number) => `${(b / 1e9).toFixed(1)} GB`

export function ModelsView() {
  const qc = useQueryClient()
  const health = useQuery({
    queryKey: ['health'],
    queryFn: async () => (await apiClient.get<{ models: Record<string, boolean> }>('/health')).data,
  })
  const llm = useQuery({
    queryKey: ['llm-status'],
    queryFn: async () => (await apiClient.get<LlmStatus>('/llm/status')).data,
    refetchInterval: (q) => (['downloading', 'starting'].includes(q.state.data?.state ?? '') ? 1000 : 10000),
  })
  const post = useMutation({
    mutationFn: async (a: { path: string; body?: object }) => (await apiClient.post<LlmStatus>(a.path, a.body)).data,
    onSuccess: (d) => qc.setQueryData(['llm-status'], d),
  })
  const s = llm.data
  const dl = s?.download

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-8 py-8 flex flex-col gap-8">
        <div>
          <div className="flex items-center gap-2"><h1 className="font-serif text-[30px] font-semibold m-0">Models</h1><HelpButton topic="models" label="Models" /></div>
          <p className="text-fg-2 mt-2 mb-0">Everything runs on this computer. Images never leave it unless you choose a cloud interpreter in Settings.</p>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="eyebrow m-0">Interpretation · local language model</h2>
          {!s ? <Loader2 className="w-5 h-5 animate-spin text-fg-3" /> : (
            <div className="card flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${s.state === 'ready' ? 'bg-ok' : s.state === 'error' ? 'bg-bad' : 'bg-fg-3'}`} />
                <span className="font-semibold">
                  {{ idle: 'Not running', downloading: 'Downloading', starting: 'Starting', ready: 'Ready', error: 'Error' }[s.state]}
                </span>
                <span className="text-fg-3">· this computer has {s.ram_gb} GB of memory</span>
              </div>
              {!s.server_available && (
                <p className="m-0 text-fg-3">The model runner is not part of this build: interpretations are written from rules or by a cloud engine.</p>
              )}
              {s.error && <p role="alert" className="m-0 text-bad">{s.error}</p>}
              {s.variants.map((v) => {
                const active = dl?.variant === v.id && s.state === 'downloading'
                return (
                  <div key={v.id} className="flex flex-wrap items-center gap-3 border-t border-ink-600 pt-3">
                    <div className="flex-1 min-w-[220px]">
                      <div className="font-medium">
                        {v.label}
                        {v.id === s.recommended && <span className="ml-2 text-[11px] px-2 py-0.5 rounded-full bg-ok/15 text-ok">recommended here</span>}
                      </div>
                      <div className="text-fg-3 text-[12px]">{gb(v.size)} · Qwen licence Apache-2.0{s.selected === v.id ? ' · in use' : ''}</div>
                      {active && dl && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded bg-ink-600">
                            <div className="h-1.5 rounded bg-rep" style={{ width: `${(100 * dl.done) / dl.total}%` }} />
                          </div>
                          <span className="tabular-nums text-fg-2 text-[12px]">{gb(dl.done)} / {gb(dl.total)}</span>
                        </div>
                      )}
                    </div>
                    {v.installed ? (
                      <span className="flex items-center gap-1 text-ok"><Check className="w-4 h-4" /> Installed</span>
                    ) : active ? (
                      <button className="btn" onClick={() => post.mutate({ path: '/llm/cancel' })}><X className="w-4 h-4" /> Cancel</button>
                    ) : (
                      <button className="btn" disabled={!s.server_available || s.state === 'downloading'}
                        onClick={() => post.mutate({ path: '/llm/download', body: { variant: v.id } })}>
                        <Download className="w-4 h-4" /> Download
                      </button>
                    )}
                  </div>
                )
              })}
              {post.isError && <p role="alert" className="m-0 text-bad">{errorText(post.error)}</p>}
            </div>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="eyebrow m-0">Image analysis</h2>
          <div className="card flex flex-col gap-2">
            {VISION.map(([k, what, model]) => {
              const ok = health.data?.models?.[k]
              return (
                <div key={k} className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${ok ? 'bg-ok' : 'bg-fg-3'}`} aria-label={ok ? 'loaded' : 'not loaded'} />
                  <span className="flex-1">{what}</span>
                  <span className="text-fg-3 text-[12px]">{model}</span>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
