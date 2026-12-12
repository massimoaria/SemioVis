import type { ImageEntry } from '../../store/analysisStore'
import type { ColourProfile, CompositionalResult, InteractiveResult } from '../../types/analysis'
import { useBook } from '../../lib/glossary'

const FEATURES = [
  { key: 'value', label: 'Value', left: 'dark', right: 'light' },
  { key: 'saturation', label: 'Saturation', left: 'pale, drained', right: 'intense' },
  { key: 'purity', label: 'Purity', left: 'hybrid', right: 'pure' },
  { key: 'modulation', label: 'Modulation', left: 'flat', right: 'modulated' },
  { key: 'differentiation', label: 'Differentiation', left: 'monochrome', right: 'varied palette' },
  { key: 'hue', label: 'Hue', left: 'blue, cool', right: 'red, warm' },
  { key: 'transparency', label: 'Transparency', left: 'opaque', right: 'transparent', third: true },
  { key: 'luminosity', label: 'Luminosity', left: 'matt', right: 'glowing', third: true },
]

const TEMP = { warm: '#E8915B', neutral: '#9A9CA3', cool: '#6CB6FF' }

/** Colour cuts across the metafunctions: modality markers (ch. 5) and
 * colour as a means of connection and contrast in composition (ch. 6). */
export function ColourInspector({ entry }: { entry: ImageEntry }) {
  const comp = entry.runs.compositional.result as CompositionalResult
  const int = entry.runs.interactive.result as InteractiveResult | null
  const n = comp.zones.length === 4 ? 2 : 3
  const book = useBook()
  const prof = comp.colour_profile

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
            <span className="text-fg-3 flex-1 truncate" title={c.features ? swatchWords(c.features) : undefined}>
              {c.features ? swatchWords(c.features) : c.zone_association}
            </span>
            <span className="tabular-nums">{Math.round(c.proportion * 100)}%</span>
          </div>
        ))}
      </section>

      {prof && (
        <section className="card flex flex-col gap-3">
          <h2 className="m-0 text-[13px] font-semibold">Distinctive features of colour{book.cite('colour_features')}</h2>
          <p className="m-0 text-fg-3 text-[12px] leading-snug">
            Each colour is a mix of values on these scales, and so a mix of meaning potentials; what they mean here depends on the context.
          </p>
          {FEATURES.filter((f) => book.ed === '3rd' || !f.third).map((f) => (
            <Scale key={f.key} label={f.label} left={f.left} right={f.right}
              v={f.key === 'transparency' ? null : prof[f.key as keyof ColourProfile] as number | null}
              empty={f.key === 'transparency' ? 'not measured: a transparent colour cannot be told from a pale one in the pixels' : 'no colour to measure'}
              note={book.gloss(`colour:${f.key}`)} />
          ))}
          {int && (
            <div className="text-fg-3 text-[12px]">
              Saturation, differentiation and modulation are also {book.t('modality')} markers{book.cite('validity_markers')}.
            </div>
          )}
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

/** A colour of the palette in the book's terms, e.g. "light, intense, warm, pure". */
function swatchWords(f: NonNullable<CompositionalResult['color_palette'][number]['features']>): string {
  const w = [f.value > 0.66 ? 'light' : f.value < 0.33 ? 'dark' : 'mid-value',
    f.saturation > 0.6 ? 'intense' : f.saturation < 0.25 ? 'pale' : 'moderate']
  if (f.hue != null) w.push(f.hue > 0.66 ? 'warm' : f.hue < 0.33 ? 'cool' : 'mid-hue')
  if (f.purity != null) w.push(f.purity > 0.66 ? 'pure' : f.purity < 0.33 ? 'hybrid' : 'part-mixed')
  return w.join(', ')
}

function Scale({ label, left, right, v, note, empty }: {
  label: string; left: string; right: string; v: number | null; note?: string; empty?: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between"><span>{label}</span>
        <span className="tabular-nums text-fg-2">{v == null ? '—' : v.toFixed(2)}</span></div>
      {v == null ? (
        <div className="text-[11px] text-fg-3 italic">{empty}</div>
      ) : (
        <>
          <div className="relative h-1.5 rounded bg-ink-600">
            <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-int border-2 border-ink-800" style={{ left: `calc(${v * 100}% - 6px)` }} />
          </div>
          <div className="flex justify-between text-[11px] text-fg-3"><span>{left}</span><span>{right}</span></div>
        </>
      )}
      {note && <div className="text-[11px] text-fg-3 leading-snug">{note}</div>}
    </div>
  )
}
