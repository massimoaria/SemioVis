import type { ImageEntry } from '../../store/analysisStore'
import type { ColourProfile, CompositionalResult, InteractiveResult } from '../../types/analysis'
import { useBook } from '../../lib/glossary'
import { cap } from '../../lib/labels'
import { enTitle } from '../../lib/review'
import { num, t, tn } from '../../i18n'
import { bookTerm, bookTermEn } from '../../i18n/terms'

/** The distinctive features of colour (terms "colour:<key>") and the two poles of each scale. */
const FEATURES: { key: string; third?: boolean }[] = [
  { key: 'value' }, { key: 'saturation' }, { key: 'purity' }, { key: 'modulation' },
  { key: 'differentiation' }, { key: 'hue' }, { key: 'transparency', third: true }, { key: 'luminosity', third: true },
]
function poles(key: string): [string, string] {
  switch (key) {
    case 'value': return [t('inspector.pole.dark'), t('inspector.pole.light')]
    case 'saturation': return [t('inspector.pole.paleDrained'), t('inspector.pole.intense')]
    case 'purity': return [t('inspector.pole.hybrid'), t('inspector.pole.pure')]
    case 'modulation': return [t('inspector.pole.flat'), t('inspector.pole.modulated')]
    case 'differentiation': return [t('inspector.pole.monochrome'), t('inspector.pole.varied')]
    case 'hue': return [t('inspector.pole.blueCool', { cool: bookTerm('cool') }), t('inspector.pole.redWarm', { warm: bookTerm('warm') })]
    case 'transparency': return [t('inspector.pole.opaque'), t('inspector.pole.transparent')]
    default: return [t('inspector.pole.matt'), t('inspector.pole.glowing')]
  }
}
const pct = (p: number) => t('inspector.pct', { n: num(Math.round(p * 100)) })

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
        <span className="eyebrow">{t('inspector.col.palette')}</span>
        <div className="flex h-12 rounded-lg overflow-hidden border border-ink-600" role="img"
          aria-label={comp.color_palette.map((c) => `${c.hex} ${pct(c.proportion)}`).join(', ')}>
          {comp.color_palette.map((c) => <div key={c.hex} style={{ background: c.hex, flex: c.proportion }} />)}
        </div>
      </div>

      <section className="card flex flex-col gap-2">
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.col.dominant')}</h2>
        {comp.color_palette.map((c) => (
          <div key={c.hex} className="flex items-center gap-2.5">
            <span className="w-5 h-5 rounded border border-ink-500" style={{ background: c.hex }} aria-hidden="true" />
            <span className="font-mono text-[12px] w-16">{c.hex}</span>
            <span className="text-fg-3 flex-1 truncate" title={c.features ? swatchWords(c.features) : undefined}>
              {c.features ? swatchWords(c.features) : c.zone_association}
            </span>
            <span className="tabular-nums">{pct(c.proportion)}</span>
          </div>
        ))}
      </section>

      {prof && (
        <section className="card flex flex-col gap-3">
          <h2 className="m-0 text-[13px] font-semibold">{t('inspector.col.features', { cite: book.cite('colour_features') })}</h2>
          <p className="m-0 text-fg-3 text-[12px] leading-snug">
            {t('inspector.col.intro')}
          </p>
          {FEATURES.filter((f) => book.ed === '3rd' || !f.third).map((f) => (
            <Scale key={f.key} label={cap(bookTerm(`colour:${f.key}`))} en={cap(bookTermEn(`colour:${f.key}`))}
              left={poles(f.key)[0]} right={poles(f.key)[1]}
              v={f.key === 'transparency' ? null : prof[f.key as keyof ColourProfile] as number | null}
              empty={f.key === 'transparency' ? t('inspector.col.notMeasured') : t('inspector.col.noColour')}
              note={book.gloss(`colour:${f.key}`)} />
          ))}
          {int && (
            <div className="text-fg-3 text-[12px]">
              {t('inspector.col.alsoMarkers', {
                a: cap(bookTerm('colour:saturation')), b: bookTerm('colour:differentiation'), c: bookTerm('colour:modulation'),
                modality: book.t('modality'), cite: book.cite('validity_markers'),
              })}
            </div>
          )}
        </section>
      )}

      <section className="card flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-semibold">{t('inspector.col.tempByZone')}</h2>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
          {comp.zones.map((z) => (
            <div key={z.zone_id} className="aspect-[4/3] rounded-md flex items-end p-1.5 text-[11px]"
              style={{ background: `${TEMP[z.color_temperature]}33`, borderLeft: `3px solid ${TEMP[z.color_temperature]}` }}
              title={enTitle(bookTerm(z.color_temperature), bookTermEn(z.color_temperature))}>
              {bookTerm(z.color_temperature)}
            </div>
          ))}
        </div>
        <div className="text-fg-3 text-[12px]">
          {tn('inspector.col.links', comp.framing.colour_continuities, {
            b: num(comp.framing.colour_discontinuities), framing: bookTerm('framing'), cite: book.cite('framing'),
          })}
        </div>
      </section>
    </>
  )
}

/** A colour of the palette in the book's terms, e.g. "light, intense, warm, pure". */
function swatchWords(f: NonNullable<CompositionalResult['color_palette'][number]['features']>): string {
  const w = [f.value > 0.66 ? t('inspector.pole.light') : f.value < 0.33 ? t('inspector.pole.dark') : t('inspector.swatch.midValue'),
    f.saturation > 0.6 ? t('inspector.pole.intense') : f.saturation < 0.25 ? t('inspector.swatch.pale') : t('inspector.swatch.moderate')]
  if (f.hue != null) w.push(f.hue > 0.66 ? bookTerm('warm') : f.hue < 0.33 ? bookTerm('cool') : t('inspector.swatch.midHue'))
  if (f.purity != null) w.push(f.purity > 0.66 ? t('inspector.pole.pure') : f.purity < 0.33 ? t('inspector.pole.hybrid') : t('inspector.swatch.partMixed'))
  return w.join(', ')
}

function Scale({ label, en, left, right, v, note, empty }: {
  label: string; en?: string; left: string; right: string; v: number | null; note?: string; empty?: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between"><span title={enTitle(label, en)}>{label}</span>
        <span className="tabular-nums text-fg-2">{v == null ? '—' : num(v, 2)}</span></div>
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
