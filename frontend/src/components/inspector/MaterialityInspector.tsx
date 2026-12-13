import { useId } from 'react'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { useBook } from '../../lib/glossary'
import { enTitle, surfaceOptions, techOptions } from '../../lib/review'
import { cap } from '../../lib/labels'
import { t } from '../../i18n'
import { bookTerm, bookTermEn } from '../../i18n/terms'
import type { CompositionalResult, Technology } from '../../types/analysis'
import { ReviewField } from './ReviewField'

/** Materiality (ch. 7): how the image was produced and on what surface.
 * The technology is a suggestion from cues in the file; the surface is
 * recorded by the analyst, since a file cannot tell it. */
export function MaterialityInspector({ entry }: { entry: ImageEntry }) {
  const comp = entry.runs.compositional.result as CompositionalResult
  const m = comp.materiality
  const book = useBook()
  const setOverride = useStore((s) => s.setOverride)
  const surfaceId = useId()
  const surface = entry.overrides['mat.surface'] ?? ''

  if (!m) {
    return <div className="card text-fg-2">{t('inspector.mat.rerun', { materiality: bookTerm('meta:materiality') })}</div>
  }

  return (
    <>
      <ReviewField entry={entry} field="mat.technology" label={`${cap(bookTerm('production technology'))}${book.cite('technology')}`} headline
        auto={m.technology} options={techOptions()}
        autoStatus={m.confidence === 'medium' ? t('inspector.mat.suggestedClear') : t('inspector.mat.suggestedWeak')}
        autoName={t('inspector.mat.suggestedLabel')} />

      <section className="card flex flex-col gap-2">
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.mat.fileShows')}</h2>
        <ul className="m-0 pl-4 flex flex-col gap-1 text-fg-2">
          {m.cues.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <div className="flex flex-col gap-1.5 mt-1">
          {(Object.keys(m.scores) as Technology[]).map((tech) => (
            <div key={tech} className="flex items-center gap-2 text-[12px]">
              <span className="w-24 capitalize text-fg-2" title={enTitle(bookTerm(tech), bookTermEn(tech))}>{bookTerm(tech)}</span>
              <div className="flex-1 h-1.5 rounded bg-ink-600 overflow-hidden">
                <div className="h-full bg-fg-2" style={{ width: `${m.scores[tech] * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="m-0 text-fg-3 text-[12px] leading-snug">
          {t('inspector.mat.boundaries', { hand: cap(bookTerm('hand')) })}
        </p>
      </section>

      <section className="card flex flex-col gap-2">
        <label htmlFor={surfaceId} className="m-0 text-[13px] font-semibold">
          {cap(bookTerm('surface'))}{book.ed === '3rd' ? book.cite('surface') : ''}
        </label>
        <select id={surfaceId} className="field" value={surface}
          onChange={(e) => setOverride(entry.meta.image_id, 'mat.surface', e.target.value || null)}>
          {surfaceOptions().map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <p className="m-0 text-fg-3 text-[12px] leading-snug">
          {t('inspector.mat.surfaceNote')}
        </p>
      </section>
    </>
  )
}
