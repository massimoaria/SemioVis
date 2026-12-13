import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { apiClient } from '../../api/client'
import { useCurrent } from '../../store/analysisStore'
import { effective, errorText } from '../../lib/runner'
import { METAS, metaLabel } from '../../lib/labels'
import { describeEdits } from '../../lib/editor'
import type { Meta } from '../../types/analysis'
import { HelpButton } from '../help/HelpButton'
import { bookTerm } from '../../i18n/terms'
import { num, t, tn, lang } from '../../i18n'

type Format = 'pdf' | 'docx' | 'html'
const FORMATS: { f: Format; label: string }[] = [
  { f: 'pdf', label: 'PDF' },
  { f: 'docx', label: 'Word' },
  { f: 'html', label: 'HTML' },
]
const MIME: Record<Format, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  html: 'text/html',
}

export function ReportView() {
  const entry = useCurrent()
  const [format, setFormat] = useState<Format>('pdf')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  if (!entry) return <div className="flex-1 flex items-center justify-center text-fg-3">{t('report.noImage')}</div>

  const ready = METAS.filter((m) => entry.runs[m].result)
  const changed = Object.keys(entry.overrides)
  const auto = entry.runs.representational.result
  const edited = entry.repEdits && auto ? describeEdits(entry.repEdits, auto) : null
  const confirmed = Object.keys(entry.confirmed)

  const generate = async () => {
    setBusy(true)
    setError(null)
    setDone(false)
    try {
      const results: Record<string, unknown> = {}
      for (const m of ready) {
        const r = effective(entry, m) as unknown as Record<string, unknown>
        const revised = entry.revised[m]
        results[m] = revised?.state === 'done'
          ? { ...r, interpretation: revised.text, interpretation_language: revised.language ?? r.interpretation_language } : r
      }
      const res = await apiClient.post('/report', {
        image_id: entry.meta.image_id,
        format,
        language: lang(),
        analysis_results: {
          ...results,
          thumbnail_base64: entry.meta.thumbnail_base64,
          image_meta: { width: entry.meta.width, height: entry.meta.height, format: entry.meta.format, filename: entry.meta.filename },
          analyst_review: {
            changed: [
              ...(edited ? [{ field: 'rep.edits', value: edited }] : []),
              ...changed.map((f) => ({ field: f, value: entry.overrides[f] })),
            ],
            confirmed,
          },
        },
      }, { responseType: 'blob' })
      const url = URL.createObjectURL(new Blob([res.data], { type: MIME[format] }))
      const a = document.createElement('a')
      a.href = url
      a.download = `${entry.meta.filename.replace(/\.[^.]+$/, '')}_semiovis.${format}`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setDone(true)
    } catch (e) {
      setError(errorText(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-8 py-8 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2"><h1 className="font-serif text-[30px] font-semibold m-0">{t('shell.view.report')}</h1><HelpButton topic="reports" label={t('report.help')} /></div>
          <p className="text-fg-2 mt-2 mb-0">{entry.meta.filename} · {num(entry.meta.width)} × {num(entry.meta.height)}</p>
        </div>

        <section className="card flex flex-col gap-2">
          <h2 className="m-0 text-[13px] font-semibold">{t('report.included')}</h2>
          {METAS.map((m: Meta) => (
            <div key={m} className="flex justify-between">
              <span>{metaLabel(m)}</span>
              <span className={entry.runs[m].result ? 'text-ok' : 'text-fg-3'}>{entry.runs[m].result ? t('report.ready') : t('report.notAnalysed')}</span>
            </div>
          ))}
          <div className="border-t border-ink-600 pt-2 mt-1 text-fg-2">
            {tn('report.changed', changed.length)}, {tn('report.confirmed', confirmed.length)}{edited ? `; ${t('report.edits', { participants: bookTerm('participants'), vectors: bookTerm('vectors'), edits: edited })}` : ''}. {t('report.marks')}
          </div>
        </section>

        <fieldset className="flex gap-3 border-0 p-0 m-0">
          <legend className="eyebrow mb-2">{t('report.format')}</legend>
          {FORMATS.map(({ f, label }) => (
            <label key={f} className={`flex-1 card cursor-pointer flex flex-col gap-0.5 ${format === f ? 'border-fg' : ''}`}>
              <input type="radio" name="fmt" value={f} checked={format === f} onChange={() => setFormat(f)} className="sr-only" />
              <span className="font-semibold">{label}</span>
              <span className="text-fg-3 text-[12px]">{t(`report.note.${f}` as const)}</span>
            </label>
          ))}
        </fieldset>

        <div className="flex items-center gap-4">
          <button className="btn-primary min-h-[44px] px-5" onClick={generate} disabled={busy || !ready.length}>
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} {t('report.save')}
          </button>
          {done && <span className="text-ok">{t('report.saved')}</span>}
          {error && <span role="alert" className="text-bad">{error}</span>}
        </div>
      </div>
    </div>
  )
}
