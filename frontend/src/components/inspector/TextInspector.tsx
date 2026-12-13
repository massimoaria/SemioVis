import { useId, useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { useBook } from '../../lib/glossary'
import {
  TXT_BARTHES, TXT_FRAMING, txtGivenNew, TXT_IDEAL_REAL, TXT_LOGIC, TXT_SALIENCE, TXT_STATUS, type Option,
} from '../../lib/review'
import { errorText, suggestRelations, textEngines, type RelationSuggestion } from '../../lib/runner'
import type { CompositionalResult } from '../../types/analysis'
import { ReviewField } from './ReviewField'

const ENGINE: Record<string, string> = {
  local_llm: 'the local model', anthropic: 'Claude', openai: 'OpenAI', gemini: 'Gemini', mistral: 'Mistral',
}
const label = (opts: Option[], v: string) => opts.find((o) => o.value === v)?.label ?? v

/**
 * Verbal text (ch. 6): the text found in the image as an element of the
 * composition, with four labels to review; then the image–text relation,
 * which the analyst codes (Martinec & Salway 2005; Barthes), with an
 * optional suggestion from a language model.
 */
export function TextInspector({ entry }: { entry: ImageEntry }) {
  const comp = entry.runs.compositional.result as CompositionalResult
  const v = comp.verbal_text
  const book = useBook()
  // Direction the result was computed with (third part of the run key).
  const rtl = entry.runs.compositional.key?.split('|')[2] === 'rtl'

  if (!v) return <div className="card text-fg-2">Run the analysis again to look for verbal text in this image.</div>
  if (!v.available) {
    return (
      <div className="card text-fg-2">
        The text reader (OCR model) is not installed, so verbal text cannot be found. It ships with the app; reinstall SemioVis to get it back.
      </div>
    )
  }
  if (!v.has_text) {
    return (
      <div className="card flex flex-col gap-1.5">
        <h2 className="m-0 text-[13px] font-semibold">No verbal text found</h2>
        <p className="m-0 text-fg-2 leading-snug">
          {v.blocks.length
            ? 'Only a few characters were read, too little to count as text in the composition.'
            : 'No writing was detected in this image.'}{' '}
          Stylised, curved or very small lettering can be missed.
        </p>
      </div>
    )
  }

  return (
    <>
      <section className="card flex flex-col gap-2" aria-label="Text found">
        <h2 className="m-0 text-[13px] font-semibold">
          Text in the composition{book.cite('verbal_composition')}
        </h2>
        <p className="m-0 text-fg-3 text-[12px] leading-snug">
          About {Math.max(1, Math.round(v.text_share * 100))}% of the image, in {v.blocks.length} block{v.blocks.length === 1 ? '' : 's'}.
          The book reads writing as one of the elements of the page, by information value, salience and framing.
        </p>
        <ol className="m-0 pl-5 flex flex-col gap-0.5 text-[13px] max-h-48 overflow-y-auto">
          {v.blocks.map((b, i) => (
            <li key={i} className={b.confidence < 0.8 ? 'text-fg-3' : 'text-fg'} title={`Read with confidence ${Math.round(b.confidence * 100)}%`}>
              {b.text}
            </li>
          ))}
        </ol>
      </section>

      <section className="card flex flex-col gap-4" aria-label="Text and picture in the composition">
        <ReviewField entry={entry} field="txt.ideal_real" label={`Ideal–Real${book.cite('verbal_ideal_real')}`}
          auto={v.ideal_real ?? 'none'} options={TXT_IDEAL_REAL} />
        <ReviewField entry={entry} field="txt.given_new"
          label={`Given–New${book.ed === '2nd' ? book.cite('verbal_given_new') : ' (2nd ed. p. 183)'}`}
          auto={v.given_new ?? 'none'} options={txtGivenNew(rtl)} />
        <ReviewField entry={entry} field="txt.framing" label={`Framing between text and picture${book.cite('verbal_framing')}`}
          auto={v.framing ?? 'separated'} options={TXT_FRAMING} />
        <ReviewField entry={entry} field="txt.salience" label={`Most salient element${book.cite('verbal_salience')}`}
          auto={v.salience ?? 'image'} options={TXT_SALIENCE} />
      </section>

      <RelationCard entry={entry} />
    </>
  )
}

function RelationCard({ entry }: { entry: ImageEntry }) {
  const book = useBook()
  const setOverride = useStore((s) => s.setOverride)
  const id = entry.meta.image_id
  const engines = useQuery({ queryKey: ['text-engines'], queryFn: textEngines, refetchInterval: 15000 })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [suggestion, setSuggestion] = useState<RelationSuggestion | null>(null)
  const by = entry.overrides['txt.suggested_by']

  const set = (field: string, value: string) => {
    setOverride(id, field, value || null)
    if (by) setOverride(id, 'txt.suggested_by', null)
  }
  const ask = async () => {
    setBusy(true); setError(null); setSuggestion(null)
    try { setSuggestion(await suggestRelations(id)) } catch (e) { setError(errorText(e)) } finally { setBusy(false) }
  }
  const accept = (s: RelationSuggestion) => {
    setOverride(id, 'txt.status', s.status)
    setOverride(id, 'txt.logic', s.logic)
    setOverride(id, 'txt.barthes', s.barthes)
    setOverride(id, 'txt.suggested_by', s.engine)
    setSuggestion(null)
  }
  const canSuggest = (engines.data?.length ?? 0) > 0

  return (
    <section className="card flex flex-col gap-3" aria-label="Image–text relation">
      <div>
        <h2 className="m-0 text-[13px] font-semibold">Image–text relation</h2>
        <p className="m-0 mt-1 text-fg-3 text-[12px] leading-snug">
          Not in <i>Reading Images</i>: status and logico-semantic relation follow Martinec &amp; Salway (2005).
          Anchorage and relay are Barthes’ terms, which the book discusses{book.cite('barthes')}. You code these; no rule sets them.
        </p>
      </div>
      <RelationSelect label="Status" value={entry.overrides['txt.status'] ?? ''} options={TXT_STATUS} onChange={(x) => set('txt.status', x)} />
      <RelationSelect label="Logico-semantic relation" value={entry.overrides['txt.logic'] ?? ''} options={TXT_LOGIC} onChange={(x) => set('txt.logic', x)} />
      <RelationSelect label="Barthes" value={entry.overrides['txt.barthes'] ?? ''} options={TXT_BARTHES} onChange={(x) => set('txt.barthes', x)} />
      {by && <p className="m-0 text-[12px] text-ok">Suggested by {ENGINE[by] ?? by}, accepted by you.</p>}

      {canSuggest ? (
        <button className="btn self-start" disabled={busy} onClick={ask}>
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {busy ? 'Asking the model…' : 'Suggest'}
        </button>
      ) : (
        <p className="m-0 text-[12px] text-fg-3">
          To get a suggestion, install the local model (Models) or add a cloud key (Settings).
        </p>
      )}
      {error && <p role="alert" className="m-0 text-[12px] text-bad">{error}</p>}
      {suggestion && (
        <div className="rounded-lg border border-ink-500 bg-ink-800 p-3 flex flex-col gap-1.5 text-[13px]">
          <div className="text-fg-3 text-[12px]">Suggested by {ENGINE[suggestion.engine] ?? suggestion.engine}: check it before accepting.</div>
          <div><span className="text-fg-3">Status:</span> {label(TXT_STATUS, suggestion.status)}</div>
          <div><span className="text-fg-3">Relation:</span> {label(TXT_LOGIC, suggestion.logic)}</div>
          <div><span className="text-fg-3">Barthes:</span> {label(TXT_BARTHES, suggestion.barthes)}</div>
          {suggestion.reason && <p className="m-0 text-fg-2 leading-snug">{suggestion.reason}</p>}
          <div className="flex gap-2 mt-1">
            <button className="btn btn-primary min-h-[30px] px-2.5" onClick={() => accept(suggestion)}>Accept</button>
            <button className="btn min-h-[30px] px-2.5" onClick={() => setSuggestion(null)}>Dismiss</button>
          </div>
        </div>
      )}
    </section>
  )
}

function RelationSelect({ label: l, value, options, onChange }: {
  label: string; value: string; options: Option[]; onChange: (v: string) => void
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-fg-3 text-[13px]">{l}</label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Not set</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}
