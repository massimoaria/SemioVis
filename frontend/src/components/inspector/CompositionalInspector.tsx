import { useStore, type ImageEntry } from '../../store/analysisStore'
import { effective } from '../../lib/runner'
import { compStructureOptions, PATH_OPTIONS, compStructure } from '../../lib/review'
import type { CompositionalResult } from '../../types/analysis'
import { useBook } from '../../lib/glossary'
import { ReviewField } from './ReviewField'
import { InterpretationCard } from './InterpretationCard'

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
      <ReviewField entry={entry} field="comp.structure" label="Composition" headline
        auto={compStructure(auto)} options={compStructureOptions(book.ed)} />

      <section className="card flex flex-col gap-3">
        <h2 className="m-0 text-[13px] font-semibold">Information value by zone</h2>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
          {r.zones.map((z, i) => {
            const v = z.information_value_score / maxV
            return (
              <div
                key={z.zone_id} tabIndex={0}
                onMouseEnter={() => setHover({ kind: 'zone', index: i })} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover({ kind: 'zone', index: i })} onBlur={() => setHover(null)}
                title={`${z.position_label}: ${z.semiotic_label}`}
                className="aspect-[4/3] rounded-md p-1.5 flex flex-col justify-between text-[10.5px] leading-tight outline-none focus:ring-2 focus:ring-fg"
                style={{ background: `rgba(184,156,255,${0.08 + 0.6 * v})`, color: v > 0.55 ? '#0F1012' : '#ECECEE' }}
              >
                <span className="font-semibold">{z.semiotic_label.split(' / ').filter((l) => l !== 'Margin').join(' / ') || '—'}</span>
                <span>{z.information_value_score.toFixed(2)}{z.has_human_figure ? ' · person' : ''}</span>
              </div>
            )
          })}
        </div>
        <p className="m-0 text-fg-3 text-[12px]">Salience of each zone, weighted by size, contrast, sharpness, foreground and people{book.cite('salience')}.</p>
        {fellBack && (
          <p className="m-0 text-fg-2 text-[12px]">
            The learned saliency model is not installed: the spectral residual was used. See Models.
          </p>
        )}
      </section>

      <section className="card flex flex-col gap-3">
        <ReviewField entry={entry} field="comp.path" label={`Reading path${book.cite('reading_path')}`}
          auto={auto.reading_path.path_shape} options={PATH_OPTIONS} />
        <div className="text-fg-3 text-[12px]">{r.reading_path.waypoints.length} salient points, numbered in the image from the most salient.</div>
      </section>

      <section className="card flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-semibold">Framing{book.cite('framing')}</h2>
        <Bar label="Connection" v={f.connection_score} />
        <Bar label="Disconnection" v={f.disconnection_score} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[12px] mt-1">
          <Kv k="Frame lines" v={f.frame_lines.length} />
          <Kv k="Colour breaks" v={f.colour_discontinuities} />
          <Kv k="Empty space" v={f.empty_space_regions} />
          <Kv k="Colour rhymes" v={f.colour_continuities} />
          <Kv k="Shape rhymes" v={f.shape_rhymes} />
          <Kv k="Vectors across" v={f.visual_vectors} />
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
      <span className="w-9 text-right tabular-nums">{v.toFixed(2)}</span>
    </div>
  )
}

function Kv({ k, v }: { k: string; v: number }) {
  return <div className="flex justify-between"><span className="text-fg-3">{k}</span><span className="tabular-nums">{v}</span></div>
}
