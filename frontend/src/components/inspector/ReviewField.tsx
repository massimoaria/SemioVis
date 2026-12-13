import { useId, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { revise } from '../../lib/runner'
import { enTitle, fieldMeta, isTextless, type Option } from '../../lib/review'
import { t } from '../../i18n'
import { useBook } from '../../lib/glossary'
import type { Meta } from '../../types/analysis'

const TONE: Record<Meta, { text: string; bg: string; ring: string }> = {
  representational: { text: 'text-rep', bg: 'bg-rep text-ink-900', ring: 'border-rep' },
  interactive: { text: 'text-int', bg: 'bg-int text-ink-900', ring: 'border-int' },
  compositional: { text: 'text-comp', bg: 'bg-comp text-ink-900', ring: 'border-comp' },
}

interface Props {
  entry: ImageEntry
  field: string
  label: string
  /** The automatic value. */
  auto: string
  options: Option[]
  /** Headline style: large serif value, full-width buttons. */
  headline?: boolean
  /** Shown after the value, e.g. "viewer power". */
  suffix?: string
  /** Status shown instead of "Automatic", e.g. when the value follows the analyst's edits. */
  autoStatus?: string
  /** How to name the automatic value once the analyst has changed it. */
  autoName?: string
}

/** A classification the analyst can confirm or change. */
export function ReviewField({ entry, field, label, auto, options, headline, suffix, autoStatus, autoName = t('inspector.review.autoLabel') }: Props) {
  const id = useId()
  const setOverride = useStore((s) => s.setOverride)
  const confirm = useStore((s) => s.confirm)
  const [editing, setEditing] = useState(false)
  const book = useBook()
  const meta = fieldMeta(field) as Meta
  const tone = TONE[meta]
  const imageId = entry.meta.image_id
  const changed = entry.overrides[field]
  const value = changed ?? auto
  const optOf = (v: string) => options.find((o) => o.value === v)
  const labelOf = (v: string) => optOf(v)?.label ?? v
  const titleOf = (v: string) => enTitle(labelOf(v), optOf(v)?.en)
  const status = changed ? t('inspector.review.changed') : entry.confirmed[field] ? t('inspector.review.confirmed') : autoStatus ?? t('inspector.review.automatic')

  const choose = (v: string) => {
    setOverride(imageId, field, v === auto ? null : v)
    setEditing(false)
    if (!isTextless(field)) void revise(imageId, meta)
  }
  const reset = () => { setOverride(imageId, field, null); if (!isTextless(field)) void revise(imageId, meta) }

  const gloss = book.gloss(value)

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className={headline ? `eyebrow ${tone.text}` : 'text-fg-3'}>{label}</span>
        <span className={`text-[11px] ${changed ? tone.text : entry.confirmed[field] ? 'text-ok' : 'text-fg-3'}`}>{status}</span>
      </div>
      {editing ? (
        <div className="flex gap-2">
          <label htmlFor={id} className="sr-only">{label}</label>
          <select
            id={id} autoFocus className="field" value={value}
            onChange={(e) => choose(e.target.value)} onBlur={() => setEditing(false)}
          >
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}{o.value === auto ? t('inspector.review.autoTag') : ''}</option>)}
          </select>
        </div>
      ) : (
        <div className={headline ? 'font-serif text-[26px] font-semibold leading-tight' : 'text-[14px] text-fg font-medium'} title={titleOf(value)}>
          {labelOf(value)}{suffix && <span className="text-fg-3 font-normal text-[13px] font-sans"> · {suffix}</span>}
        </div>
      )}
      {changed && <div className="text-[12px] text-fg-3">{t('inspector.colon', { label: autoName })} {labelOf(auto)}</div>}
      {gloss && headline && <p className="m-0 text-fg-2 leading-snug">{gloss}</p>}
      <div className={`flex gap-2 ${headline ? 'mt-1.5' : ''}`}>
        {!changed && !entry.confirmed[field] && (
          <button
            onClick={() => confirm(imageId, field)}
            className={headline ? `flex-1 min-h-[40px] rounded-lg font-semibold inline-flex items-center justify-center gap-1.5 ${tone.bg}` : 'btn min-h-[30px] px-2.5'}
          >
            <Check className="w-4 h-4" /> {t('inspector.review.confirm')}
          </button>
        )}
        <button onClick={() => setEditing(true)} className={headline ? 'btn flex-1 min-h-[40px]' : 'btn min-h-[30px] px-2.5'}>
          {t('inspector.review.change')}
        </button>
        {changed && (
          <button onClick={reset} className={headline ? 'btn min-h-[40px]' : 'btn min-h-[30px] px-2.5'} aria-label={t('inspector.review.reset')}>
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
