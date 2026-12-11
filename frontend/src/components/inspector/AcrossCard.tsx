import { useStore, type ImageEntry } from '../../store/analysisStore'
import { effective } from '../../lib/runner'
import { contactOf } from '../../lib/review'
import { cap, human } from '../../lib/labels'
import type { CompositionalResult, InspectorTab, InteractiveResult, RepresentationalResult } from '../../types/analysis'

/** One line per metafunction, so the reading of the whole image stays in view. */
export function AcrossCard({ entry }: { entry: ImageEntry }) {
  const setTab = useStore((s) => s.setTab)
  const rep = effective(entry, 'representational') as RepresentationalResult | null
  const int = effective(entry, 'interactive') as InteractiveResult | null
  const comp = effective(entry, 'compositional') as CompositionalResult | null

  const facts: { k: string; v: string; tone: string; tab: InspectorTab }[] = []
  if (rep) facts.push({
    k: 'Structure', tone: 'text-rep', tab: 'representational',
    v: `${cap(rep.structure_type)} · ${human(rep.narrative_subtype ?? rep.conceptual_subtype)}`,
  })
  if (int) {
    facts.push({ k: 'Contact', tone: 'text-int', tab: 'interactive', v: cap(contactOf(int.faces) ?? 'offer') })
    if (int.main_social_distance) facts.push({ k: 'Social distance', tone: 'text-int', tab: 'interactive', v: cap(human(int.main_social_distance)) })
    facts.push({ k: 'Angle', tone: 'text-int', tab: 'interactive', v: `${cap(human(int.vertical_angle))} · ${int.horizontal_angle}` })
  }
  if (comp) {
    facts.push({
      k: 'Composition', tone: 'text-comp', tab: 'compositional',
      v: comp.composition_type === 'centred'
        ? `Centred · ${human(comp.centred_subtype)}`
        : `Polarized · ${(comp.polarization_axes ?? []).map(human).join(' + ') || 'weak axes'}`,
    })
    facts.push({ k: 'Reading path', tone: 'text-comp', tab: 'compositional', v: cap(human(comp.reading_path.path_shape)) })
  }
  if (!facts.length) return null

  return (
    <section className="card flex flex-col gap-2">
      <h2 className="m-0 text-[13px] font-semibold">Across metafunctions</h2>
      {facts.map((f) => (
        <button key={f.k} onClick={() => setTab(f.tab)} className="flex justify-between gap-3 text-left hover:bg-ink-700 rounded px-1 -mx-1 py-0.5">
          <span className="text-fg-3">{f.k}</span>
          <span className={`${f.tone} text-right`}>{f.v}</span>
        </button>
      ))}
    </section>
  )
}
