import { useStore, type ImageEntry } from '../../store/analysisStore'
import { effective } from '../../lib/runner'
import { compStructureOptions, pathOptions, compStructure } from '../../lib/review'
import type { CompositionalResult } from '../../types/analysis'
import { useBook } from '../../lib/glossary'
import { cap } from '../../lib/labels'
import { num, t, tk, tn } from '../../i18n'
import { bookTerm } from '../../i18n/terms'
import { ReviewField } from './ReviewField'
import { InterpretationCard } from './InterpretationCard'

/** A zone's semiotic label ("Ideal / Given") with each term in the current language. */
const zoneTerms = (label: string) => label.split(' / ').map((l) => bookTerm(l))

export function CompositionalInspector({ entry }: { entry: ImageEntry }) {
  const auto = entry.runs.compositional.result!
  const r = effective(entry, 'compositional') as CompositionalResult
  const setHover = useStore((s) => s.setHover)
  const book = useBook()
  const n = r.zones.length === 4 ? 2 : 3
  const maxV = Math.max(...r.zones.map((z) => z.information_value_score), 1e-6)
  const f = r.framing
  // The run key starts with the saliency method asked for; the result says which one ran.
  const asked = entry.runs.compositional.key?.split('|')[0]
  const fellBack = asked === 'learned' && auto.saliency_method && auto.saliency_method !== 'learned'

  return (
    <>
      <ReviewField entry={entry} field="comp.structure" label={t('inspector.composition')} headline
        auto={compStructure(auto)} options={compStructureOptions(book.ed)} />

      <section className="card flex flex-col gap-3">
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.comp.infoByZone', { value: cap(bookTerm('information value')) })}</h2>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
          {r.zones.map((z, i) => {
            const v = z.information_value_score / maxV
            return (
              <div
                key={z.zone_id} tabIndex={0}
                onMouseEnter={() => setHover({ kind: 'zone', index: i })} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover({ kind: 'zone', index: i })} onBlur={() => setHover(null)}
                title={`${t('inspector.colon', { label: tk(`inspector.pos.${z.position_label}`, z.position_label) })} ${zoneTerms(z.semiotic_label).join(' / ')}`}
                className="aspect-[4/3] rounded-md p-1.5 flex flex-col justify-between text-[10.5px] leading-tight outline-none focus:ring-2 focus:ring-fg"
                style={{ background: `rgba(184,156,255,${0.08 + 0.6 * v})`, color: v > 0.55 ? '#0F1012' : '#ECECEE' }}
              >
                <span className="font-semibold">{z.semiotic_label.split(' / ').filter((l) => l !== 'Margin').map((l) => bookTerm(l)).join(' / ') || '—'}</span>
                <span>{num(z.information_value_score, 2)}{z.has_human_figure ? ` · ${t('inspector.comp.person')}` : ''}</span>
              </div>
            )
          })}
        </div>
        <p className="m-0 text-fg-3 text-[12px]">{t('inspector.comp.salienceNote', { salience: cap(bookTerm('salience')), cite: book.cite('salience') })}</p>
        {fellBack && (
          <p className="m-0 text-fg-2 text-[12px]">
            {t('inspector.comp.fellBack', { models: t('shell.view.models') })}
          </p>
        )}
      </section>

      <section className="card flex flex-col gap-3">
        <ReviewField entry={entry} field="comp.path" label={`${cap(bookTerm('reading path'))}${book.cite('reading_path')}`}
          auto={auto.reading_path.path_shape} options={pathOptions()} />
        <div className="text-fg-3 text-[12px]">{tn('inspector.comp.points', r.reading_path.waypoints.length)}</div>
      </section>

      <section className="card flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-semibold">{cap(bookTerm('framing'))}{book.cite('framing')}</h2>
        <Bar label={t('inspector.comp.connection')} v={f.connection_score} />
        <Bar label={t('inspector.comp.disconnection')} v={f.disconnection_score} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[12px] mt-1">
          <Kv k={t('inspector.comp.frameLines')} v={f.frame_lines.length} />
          <Kv k={t('inspector.comp.colourBreaks')} v={f.colour_discontinuities} />
          <Kv k={t('inspector.comp.emptySpace')} v={f.empty_space_regions} />
          <Kv k={t('inspector.comp.colourRhymes')} v={f.colour_continuities} />
          <Kv k={t('inspector.comp.shapeRhymes')} v={f.shape_rhymes} />
          <Kv k={t('inspector.comp.vectorsAcross', { vectors: cap(bookTerm('vectors')) })} v={f.visual_vectors} />
        </div>
      </section>

      <InterpretationCard entry={entry} meta="compositional" />
    </>
  )
}

function Bar({ label, v }: { label: string; v: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 text-fg-3">{label}</span>
      <div className="flex-1 h-1.5 rounded bg-ink-600"><div className="h-1.5 rounded bg-comp" style={{ width: `${Math.round(v * 100)}%` }} /></div>
      <span className="w-9 text-right tabular-nums">{num(v, 2)}</span>
    </div>
  )
}

function Kv({ k, v }: { k: string; v: number }) {
  return <div className="flex justify-between"><span className="text-fg-3">{k}</span><span className="tabular-nums">{num(v)}</span></div>
}
