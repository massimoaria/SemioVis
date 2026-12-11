import { useStore, type ImageEntry } from '../../store/analysisStore'
import { effective } from '../../lib/runner'
import { REP_STRUCTURE_OPTIONS, repStructure } from '../../lib/review'
import { human } from '../../lib/labels'
import type { RepresentationalResult, Vector } from '../../types/analysis'
import { ReviewField } from './ReviewField'
import { InterpretationCard } from './InterpretationCard'

const SOURCE: Record<string, string> = { limb: 'Arm or limb', gaze: 'Eyeline', line: 'Diagonal linking two participants' }

export function RepresentationalInspector({ entry }: { entry: ImageEntry }) {
  const auto = entry.runs.representational.result!
  const r = effective(entry, 'representational') as RepresentationalResult
  const setHover = useStore((s) => s.setHover)
  const process = r.vectors.filter((v) => v.source !== 'line' || v.from_participant != null || v.to_participant != null)
  const bySource = process.reduce<Record<string, number>>((a, v: Vector) => {
    const k = v.source ?? 'line'
    a[k] = (a[k] ?? 0) + 1
    return a
  }, {})
  // People and animals first, then objects, each by confidence.
  const parts = r.participants
    .map((p, i) => ({ p, i }))
    .sort((a, b) => Number(b.p.is_human || b.p.is_animal) - Number(a.p.is_human || a.p.is_animal) || b.p.confidence - a.p.confidence)

  return (
    <>
      <ReviewField
        entry={entry} field="rep.structure" label="Structure" headline
        auto={repStructure(auto)} options={REP_STRUCTURE_OPTIONS}
      />

      <section className="card flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-semibold">Participants <span className="text-fg-3 font-normal">({r.participants.length})</span></h2>
        {parts.length === 0 && <div className="text-fg-3">No participants detected.</div>}
        <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
          {parts.map(({ p, i }) => (
            <li
              key={i} tabIndex={0}
              onMouseEnter={() => setHover({ kind: 'participant', index: i })} onMouseLeave={() => setHover(null)}
              onFocus={() => setHover({ kind: 'participant', index: i })} onBlur={() => setHover(null)}
              className="flex items-center gap-2.5 rounded-md px-1.5 py-1 -mx-1.5 hover:bg-ink-700 focus:bg-ink-700 outline-none"
            >
              <span className="flex-1 min-w-0 truncate">
                {p.label} <span className="text-fg-3">{Math.round(p.confidence * 100)}%</span>
              </span>
              {(p.roles ?? []).map((role) => (
                <span key={role} className="px-2 py-0.5 rounded-full bg-rep-soft text-rep-text font-semibold text-[12px]">{role}</span>
              ))}
            </li>
          ))}
        </ul>
      </section>

      <section className="card flex flex-col gap-2">
        <h2 className="m-0 text-[13px] font-semibold">Vectors</h2>
        {process.length === 0 && <div className="text-fg-3">No vector links the participants: a sign of a conceptual image (p. 59).</div>}
        {Object.entries(bySource).map(([k, n]) => (
          <div key={k} className="flex justify-between"><span className="text-fg-3">{SOURCE[k] ?? k}</span><span>{n}</span></div>
        ))}
        <div className="flex justify-between"><span className="text-fg-3">Other diagonal lines</span><span>{r.vectors.length - process.length}</span></div>
        <div className="flex justify-between"><span className="text-fg-3">Dominant direction</span><span className="capitalize">{human(r.dominant_direction)}</span></div>
      </section>

      <InterpretationCard entry={entry} meta="representational" />
    </>
  )
}
