import type { ImageEntry } from '../../store/analysisStore'
import type { CompositionalResult, InteractiveResult } from '../../types/analysis'
import { useBook } from '../../lib/glossary'

const TEMP = { warm: '#E8915B', neutral: '#9A9CA3', cool: '#6CB6FF' }

/** Colour cuts across the metafunctions: modality markers (ch. 5) and
 * colour as a means of connection and contrast in composition (ch. 6). */
export function ColourInspector({ entry }: { entry: ImageEntry }) {
  const comp = entry.runs.compositional.result as CompositionalResult
  const int = entry.runs.interactive.result as InteractiveResult | null
  const n = comp.zones.length === 4 ? 2 : 3
  const book = useBook()

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <span className="eyebrow">Palette</span>
        <div className="flex h-12 rounded-lg overflow-hidden border border-ink-600" role="img"
          aria-label={comp.color_palette.map((c) => `${c.hex} ${Math.round(c.proportion * 100)}%`).join(', ')}>
          {comp.color_palette.map((c) => <div key={c.hex} style={{ background: c.hex, flex: c.proportion }} />)}
        </div>
      </div>

      <section className="card flex flex-col gap-2">
        <h2 className="m-0 text-[13px] font-semibold">Dominant colours</h2>
        {comp.color_palette.map((c) => (
          <div key={c.hex} className="flex items-center gap-2.5">
            <span className="w-5 h-5 rounded border border-ink-500" style={{ background: c.hex }} aria-hidden="true" />
            <span className="font-mono text-[12px] w-16">{c.hex}</span>
            <span className="text-fg-3 flex-1 truncate">{c.zone_association}</span>
            <span className="tabular-nums">{Math.round(c.proportion * 100)}%</span>
          </div>
        ))}
      </section>

      {int && (
        <section className="card flex flex-col gap-2.5">
          <h2 className="m-0 text-[13px] font-semibold">Colour as {book.t('modality')} marker{book.cite('validity_markers')}</h2>
          <Scale label="Saturation" left="black & white" right="full colour" v={int.modality_profile.colour_saturation} />
          <Scale label="Differentiation" left="monochrome" right="diverse palette" v={int.modality_profile.colour_differentiation} />
          <Scale label="Modulation" left="flat" right="fully modulated" v={int.modality_profile.colour_modulation} />
        </section>
      )}

      <section className="card flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-semibold">Temperature by zone</h2>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
          {comp.zones.map((z) => (
            <div key={z.zone_id} className="aspect-[4/3] rounded-md flex items-end p-1.5 text-[11px]"
              style={{ background: `${TEMP[z.color_temperature]}33`, borderLeft: `3px solid ${TEMP[z.color_temperature]}` }}>
              {z.color_temperature}
            </div>
          ))}
        </div>
        <div className="text-fg-3 text-[12px]">
          Colour links {comp.framing.colour_continuities} pairs of zones and separates {comp.framing.colour_discontinuities} (framing{book.cite('framing')}).
        </div>
      </section>
    </>
  )
}

function Scale({ label, left, right, v }: { label: string; left: string; right: string; v: number }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between"><span>{label}</span><span className="tabular-nums text-fg-2">{v.toFixed(2)}</span></div>
      <div className="relative h-1.5 rounded bg-ink-600">
        <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-int border-2 border-ink-800" style={{ left: `calc(${v * 100}% - 6px)` }} />
      </div>
      <div className="flex justify-between text-[11px] text-fg-3"><span>{left}</span><span>{right}</span></div>
    </div>
  )
}
