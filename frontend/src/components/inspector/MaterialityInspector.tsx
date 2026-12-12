import { useId } from 'react'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { useBook } from '../../lib/glossary'
import { SURFACE_OPTIONS, TECH_OPTIONS } from '../../lib/review'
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
    return <div className="card text-fg-2">Run the analysis again to see the materiality of this image.</div>
  }

  return (
    <>
      <ReviewField entry={entry} field="mat.technology" label={`Production technology${book.cite('technology')}`} headline
        auto={m.technology} options={TECH_OPTIONS}
        autoStatus={m.confidence === 'medium' ? 'Suggested, fairly clear cues' : 'Suggested, weak cues'}
        autoName="Suggested label" />

      <section className="card flex flex-col gap-2">
        <h2 className="m-0 text-[13px] font-semibold">What the file shows</h2>
        <ul className="m-0 pl-4 flex flex-col gap-1 text-fg-2">
          {m.cues.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <div className="flex flex-col gap-1.5 mt-1">
          {(Object.keys(m.scores) as Technology[]).map((t) => (
            <div key={t} className="flex items-center gap-2 text-[12px]">
              <span className="w-24 capitalize text-fg-2">{t}</span>
              <div className="flex-1 h-1.5 rounded bg-ink-600 overflow-hidden">
                <div className="h-full bg-fg-2" style={{ width: `${m.scores[t] * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="m-0 text-fg-3 text-[12px] leading-snug">
          The book notes that the boundaries are not clear-cut: photographs are retouched, paintings reach us as photographs.
          A reproduced painting is a photograph or scan as a file, so set it to Hand if that is what was made.
        </p>
      </section>

      <section className="card flex flex-col gap-2">
        <label htmlFor={surfaceId} className="m-0 text-[13px] font-semibold">
          Surface{book.ed === '3rd' ? book.cite('surface') : ''}
        </label>
        <select id={surfaceId} className="field" value={surface}
          onChange={(e) => setOverride(entry.meta.image_id, 'mat.surface', e.target.value || null)}>
          {SURFACE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <p className="m-0 text-fg-3 text-[12px] leading-snug">
          Where the image was made or is seen: a wall or screen favours public viewing, a page private viewing. The file cannot tell, so it is up to you.
        </p>
      </section>
    </>
  )
}
