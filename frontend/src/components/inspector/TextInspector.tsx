import { useId, useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { useBook } from '../../lib/glossary'
import {
  txtBarthesOptions, txtFramingOptions, txtGivenNew, txtIdealRealOptions, txtLogicOptions, txtSalienceOptions,
  txtStatusOptions, type Option,
} from '../../lib/review'
import { cap } from '../../lib/labels'
import { num, t, tn } from '../../i18n'
import { bookTerm } from '../../i18n/terms'
import { errorText, suggestRelations, textEngines, type RelationSuggestion } from '../../lib/runner'
import type { CompositionalResult } from '../../types/analysis'
import { ReviewField } from './ReviewField'

const ENGINE: Record<string, string> = {
  anthropic: 'Claude', openai: 'OpenAI', gemini: 'Gemini', mistral: 'Mistral',
}
const engineName = (e: string) => (e === 'local_llm' ? t('inspector.engine.localModel') : ENGINE[e] ?? e)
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

  if (!v) return <div className="card text-fg-2">{t('inspector.txt.rerun')}</div>
  if (!v.available) {
    return (
      <div className="card text-fg-2">
        {t('inspector.txt.noOcr')}
      </div>
    )
  }
  if (!v.has_text) {
    return (
      <div className="card flex flex-col gap-1.5">
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.txt.none')}</h2>
        <p className="m-0 text-fg-2 leading-snug">
          {v.blocks.length ? t('inspector.txt.fewChars') : t('inspector.txt.noWriting')}{' '}
          {t('inspector.txt.missed')}
        </p>
      </div>
    )
  }

  return (
    <>
      <section className="card flex flex-col gap-2" aria-label={t('inspector.txt.found')}>
        <h2 className="m-0 text-[13px] font-semibold">
          {t('inspector.txt.inComposition', { cite: book.cite('verbal_composition') })}
        </h2>
        <p className="m-0 text-fg-3 text-[12px] leading-snug">
          {tn('inspector.txt.share', v.blocks.length, { pct: num(Math.max(1, Math.round(v.text_share * 100))) })}{' '}
          {t('inspector.txt.bookReads', { infoValue: bookTerm('information value'), salience: bookTerm('salience'), framing: bookTerm('framing') })}
        </p>
        <ol className="m-0 pl-5 flex flex-col gap-0.5 text-[13px] max-h-48 overflow-y-auto">
          {v.blocks.map((b, i) => (
            <li key={i} className={b.confidence < 0.8 ? 'text-fg-3' : 'text-fg'} title={t('inspector.txt.readConfidence', { pct: num(Math.round(b.confidence * 100)) })}>
              {b.text}
            </li>
          ))}
        </ol>
      </section>

      <section className="card flex flex-col gap-4" aria-label={t('inspector.txt.pictureAria')}>
        <ReviewField entry={entry} field="txt.ideal_real" label={`${bookTerm('ideal_real')}${book.cite('verbal_ideal_real')}`}
          auto={v.ideal_real ?? 'none'} options={txtIdealRealOptions()} />
        <ReviewField entry={entry} field="txt.given_new"
          label={`${bookTerm('given_new')}${book.ed === '2nd' ? book.cite('verbal_given_new') : t('inspector.txt.givenNew2nd')}`}
          auto={v.given_new ?? 'none'} options={txtGivenNew(rtl)} />
        <ReviewField entry={entry} field="txt.framing" label={t('inspector.txt.framing', { framing: cap(bookTerm('framing')), cite: book.cite('verbal_framing') })}
          auto={v.framing ?? 'separated'} options={txtFramingOptions()} />
        <ReviewField entry={entry} field="txt.salience" label={t('inspector.txt.salient', { cite: book.cite('verbal_salience') })}
          auto={v.salience ?? 'image'} options={txtSalienceOptions()} />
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
  const [statusOpts, logicOpts, barthesOpts] = [txtStatusOptions(), txtLogicOptions(), txtBarthesOptions()]
  const [introA, introB] = t('inspector.rel.intro').split('{book}')

  return (
    <section className="card flex flex-col gap-3" aria-label={t('inspector.rel.title')}>
      <div>
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.rel.title')}</h2>
        <p className="m-0 mt-1 text-fg-3 text-[12px] leading-snug">
          {introA}<i>Reading Images</i>{introB}{' '}
          {t('inspector.rel.barthes', { anchorage: cap(bookTerm('anchorage')), relay: bookTerm('relay'), cite: book.cite('barthes') })}
        </p>
      </div>
      <RelationSelect label={t('inspector.rel.status')} value={entry.overrides['txt.status'] ?? ''} options={statusOpts} onChange={(x) => set('txt.status', x)} />
      <RelationSelect label={t('inspector.rel.logic')} value={entry.overrides['txt.logic'] ?? ''} options={logicOpts} onChange={(x) => set('txt.logic', x)} />
      <RelationSelect label="Barthes" value={entry.overrides['txt.barthes'] ?? ''} options={barthesOpts} onChange={(x) => set('txt.barthes', x)} />
      {by && <p className="m-0 text-[12px] text-ok">{t('inspector.rel.accepted', { engine: engineName(by) })}</p>}

      {canSuggest ? (
        <button className="btn self-start" disabled={busy} onClick={ask}>
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {busy ? t('inspector.rel.asking') : t('inspector.rel.suggest')}
        </button>
      ) : (
        <p className="m-0 text-[12px] text-fg-3">
          {t('inspector.rel.howTo', { models: t('shell.view.models'), settings: t('shell.settings') })}
        </p>
      )}
      {error && <p role="alert" className="m-0 text-[12px] text-bad">{error}</p>}
      {suggestion && (
        <div className="rounded-lg border border-ink-500 bg-ink-800 p-3 flex flex-col gap-1.5 text-[13px]">
          <div className="text-fg-3 text-[12px]">{t('inspector.rel.check', { engine: engineName(suggestion.engine) })}</div>
          <div><span className="text-fg-3">{t('inspector.colon', { label: t('inspector.rel.status') })}</span> {label(statusOpts, suggestion.status)}</div>
          <div><span className="text-fg-3">{t('inspector.colon', { label: t('inspector.rel.relation') })}</span> {label(logicOpts, suggestion.logic)}</div>
          <div><span className="text-fg-3">{t('inspector.colon', { label: 'Barthes' })}</span> {label(barthesOpts, suggestion.barthes)}</div>
          {suggestion.reason && <p className="m-0 text-fg-2 leading-snug">{suggestion.reason}</p>}
          <div className="flex gap-2 mt-1">
            <button className="btn btn-primary min-h-[30px] px-2.5" onClick={() => accept(suggestion)}>{t('inspector.rel.accept')}</button>
            <button className="btn min-h-[30px] px-2.5" onClick={() => setSuggestion(null)}>{t('common.dismiss')}</button>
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
        <option value="">{t('inspector.notSet')}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}
