import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Check, Download, Loader2, Trash2, X } from 'lucide-react'
import { apiClient } from '../../api/client'
import { errorText } from '../../lib/runner'
import { HelpButton } from '../help/HelpButton'
import { bookTerm } from '../../i18n/terms'
import { num, t, tk } from '../../i18n'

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

/** Model id and the model behind it; what each one does is visionLabel(id). */
const VISION = [
  ['objects', 'YOLOX-s · Apache-2.0'],
  ['persons', 'RTMO-s · Apache-2.0'],
  ['faces', 'YuNet · MIT'],
  ['emotions', 'FER+ · MIT'],
  ['depth', 'MiDaS v2.1 small · MIT'],
  ['text', 'PP-OCRv6 small · Apache-2.0'],
  ['saliency', 'UNISAL · Apache-2.0'],
] as const

const visionLabel = (k: (typeof VISION)[number][0]) =>
  k === 'objects' ? t('models.vision.objects', { participants: bookTerm('participants') }) : t(`models.vision.${k}` as const)

const gb = (b: number) => t('models.gb', { n: num(b / 1e9, 1) })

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
  const [asking, setAsking] = useState<string | null>(null)
  const s = llm.data
  const dl = s?.download

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-8 py-8 flex flex-col gap-8">
        <div>
          <div className="flex items-center gap-2"><h1 className="font-serif text-[30px] font-semibold m-0">{t('shell.view.models')}</h1><HelpButton topic="models" label={t('shell.view.models')} /></div>
          <p className="text-fg-2 mt-2 mb-0">{t('models.intro')}</p>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="eyebrow m-0">{t('models.llmHeading')}</h2>
          {!s ? <Loader2 className="w-5 h-5 animate-spin text-fg-3" /> : (
            <div className="card flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${s.state === 'ready' ? 'bg-ok' : s.state === 'error' ? 'bg-bad' : 'bg-fg-3'}`} />
                <span className="font-semibold">
                  {t(`models.state.${s.state}` as const)}
                </span>
                <span className="text-fg-3">· {t('models.ram', { gb: num(s.ram_gb) })}</span>
              </div>
              {!s.server_available && (
                <p className="m-0 text-fg-3">{t('models.noRunner')}</p>
              )}
              {s.error && <p role="alert" className="m-0 text-bad">{s.error}</p>}
              {s.variants.map((v) => {
                const active = dl?.variant === v.id && s.state === 'downloading'
                return (
                  <div key={v.id} className="flex flex-wrap items-center gap-3 border-t border-ink-600 pt-3">
                    <div className="flex-1 min-w-[220px]">
                      <div className="font-medium">
                        {tk(`models.variant.${v.id}`, v.label)}
                        {v.id === s.recommended && <span className="ml-2 text-[11px] px-2 py-0.5 rounded-full bg-ok/15 text-ok">{t('models.recommended')}</span>}
                      </div>
                      <div className="text-fg-3 text-[12px]">{gb(v.size)} · {t('models.licence')}{s.selected === v.id ? ` · ${t('models.inUse')}` : ''}</div>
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
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-ok"><Check className="w-4 h-4" /> {t('models.installed')}</span>
                        {asking !== v.id && (
                          <button className="btn" disabled={s.state === 'downloading' || post.isPending} onClick={() => setAsking(v.id)}>
                            <Trash2 className="w-4 h-4" /> {t('models.remove')}
                          </button>
                        )}
                      </div>
                    ) : active ? (
                      <button className="btn" onClick={() => post.mutate({ path: '/llm/cancel' })}><X className="w-4 h-4" /> {t('common.cancel')}</button>
                    ) : (
                      <button className="btn" disabled={!s.server_available || s.state === 'downloading'}
                        onClick={() => post.mutate({ path: '/llm/download', body: { variant: v.id } })}>
                        <Download className="w-4 h-4" /> {t('models.download')}
                      </button>
                    )}
                    {asking === v.id && v.installed && (
                      <div role="alert" className="basis-full flex flex-wrap items-center gap-3 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2">
                        <span className="flex-1 min-w-[220px]">{t('models.removeAsk', { size: gb(v.size) })}</span>
                        <button className="btn" onClick={() => setAsking(null)}>{t('common.cancel')}</button>
                        <button className="btn border-bad/60 text-bad" disabled={post.isPending}
                          onClick={() => post.mutate({ path: '/llm/remove', body: { variant: v.id } }, { onSettled: () => setAsking(null) })}>
                          <Trash2 className="w-4 h-4" /> {t('models.remove')}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
              {post.isError && <p role="alert" className="m-0 text-bad">{errorText(post.error)}</p>}
            </div>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="eyebrow m-0">{t('models.imageAnalysis')}</h2>
          <div className="card flex flex-col gap-2">
            {VISION.map(([k, model]) => {
              const ok = health.data?.models?.[k]
              return (
                <div key={k} className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${ok ? 'bg-ok' : 'bg-fg-3'}`} aria-label={ok ? t('models.loaded') : t('models.notLoaded')} />
                  <span className="flex-1">{visionLabel(k)}</span>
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
