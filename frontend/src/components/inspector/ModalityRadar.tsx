import type { ModalityProfile } from '../../types/analysis'
import { cap } from '../../lib/labels'
import { enTitle } from '../../lib/review'
import { num, t, tEn } from '../../i18n'
import { bookTerm, bookTermEn } from '../../i18n/terms'

/** Each marker and the term its short label stands for (Context and Detail are shortened). */
const AXES: [keyof ModalityProfile, string][] = [
  ['colour_saturation', 'colour:saturation'],
  ['colour_differentiation', 'colour:differentiation'],
  ['colour_modulation', 'colour:modulation'],
  ['contextualization', 'marker:contextualization'],
  ['representation', 'marker:representation'],
  ['depth', 'marker:depth'],
  ['illumination', 'marker:illumination'],
  ['brightness', 'marker:brightness'],
]
const SHORT: Record<string, 'inspector.radar.context' | 'inspector.radar.detail'> = {
  'marker:contextualization': 'inspector.radar.context', 'marker:representation': 'inspector.radar.detail',
}
const axisLabel = (code: string) => (SHORT[code] ? t(SHORT[code]) : cap(bookTerm(code)))

/** Values with the highest modality for each coding orientation (pp. 163–166),
 * as scored by the backend; null = the orientation does not weigh this marker. */
const IDEAL: Record<string, (number | null)[]> = {
  naturalistic: AXES.map(() => 0.65),
  sensory: AXES.map(() => 1),
  technological: AXES.map(() => 0),
  abstract: [0, null, null, 0, 0, 0, null, null],
}

/** 8-axis radar of the modality markers (pp. 160–163), drawn in SVG. */
export function ModalityRadar({ profile, orientation }: { profile: ModalityProfile; orientation: string }) {
  const S = 300
  const c = S / 2
  const R = 98
  const PAD = 45 // room for the side labels (Illumination, Differentiation, Modulation)
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length
    return [c + Math.cos(a) * R * v, c + Math.sin(a) * R * v]
  }
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).join(',')).join(' ')
  const observed = AXES.map(([k]) => profile[k])
  const ideal = (IDEAL[orientation] ?? IDEAL.naturalistic).map((v, i) => v ?? observed[i])
  const labels = AXES.map(([, code]) => axisLabel(code))

  return (
    <svg viewBox={`${-PAD} 0 ${S + 2 * PAD} ${S}`} className="w-full h-auto" role="img"
      aria-label={t('inspector.radar.aria', {
        modality: cap(bookTerm('modality')),
        values: AXES.map(([k], i) => `${labels[i]} ${num(profile[k], 2)}`).join(', '),
      })}>
      {[0.25, 0.5, 0.75, 1].map((r) => (
        <polygon key={r} points={poly(AXES.map(() => r))} fill="none" stroke="#26282D" strokeWidth={1} />
      ))}
      {AXES.map(([, code], i) => {
        const [x, y] = pt(i, 1)
        const [lx, ly] = pt(i, 1.2)
        const label = labels[i]
        const en = enTitle(label, SHORT[code] ? tEn(SHORT[code]) : cap(bookTermEn(code)))
        return (
          <g key={code}>
            <line x1={c} y1={c} x2={x} y2={y} stroke="#26282D" />
            <text x={lx} y={ly} textAnchor={Math.abs(lx - c) < 4 ? 'middle' : lx > c ? 'start' : 'end'}
              dominantBaseline="middle" fontSize={11} fill="#9A9CA3">{label}{en && <title>{en}</title>}</text>
          </g>
        )
      })}
      <polygon points={poly(ideal)} fill="none" stroke="#ECECEE" strokeOpacity={0.55} strokeDasharray="4 4" strokeWidth={1.5} />
      <polygon points={poly(observed)} fill="#6CB6FF" fillOpacity={0.22} stroke="#6CB6FF" strokeWidth={2} />
      {observed.map((v, i) => {
        const [x, y] = pt(i, v)
        return <circle key={i} cx={x} cy={y} r={3} fill="#6CB6FF" />
      })}
    </svg>
  )
}
