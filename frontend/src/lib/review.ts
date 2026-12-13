/**
 * The analyst's review of the automatic labels: each classification can be
 * confirmed or changed. Changes are kept apart from the automatic results and
 * applied on top of them, so a re-run never loses them and the report can say
 * which labels the analyst set.
 *
 * Field ids:
 *   rep.structure            "narrative:transactional", "conceptual:analytical", ...
 *   int.face.<face_id>.gaze  "demand" | "offer"
 *   int.distance             social distance of the main figure
 *   int.vertical             "high" | "eye_level" | "low"
 *   int.horizontal           "frontal" | "oblique"
 *   comp.structure           "centred:centre_margin", "polarized:given_new+ideal_real", ...
 *   comp.path                reading-path shape
 *   mat.technology           "hand" | "recording" | "synthesizing"
 *   mat.surface              surface named by the analyst (no automatic value)
 *   txt.ideal_real           verbal text and picture on the Ideal–Real axis (ch. 6)
 *   txt.given_new            ... on the Given–New axis
 *   txt.framing              "segregated" | "separated" | "integrated"
 *   txt.salience             most salient element: "text" | "image"
 *   txt.status               Martinec & Salway status (analyst; a model may suggest)
 *   txt.logic                Martinec & Salway logico-semantic relation (analyst)
 *   txt.barthes              "anchorage" | "relay" (analyst)
 *   txt.suggested_by         engine whose suggestion the analyst accepted (bookkeeping)
 */
import type {
  CompositionalResult, Edition, FaceAnalysis, InteractiveResult, RepresentationalResult, Technology, VerbalText,
} from '../types/analysis'
import { cap, human } from './labels'
import { t } from '../i18n'
import { bookTerm, bookTermEn } from '../i18n/terms'

export type Overrides = Record<string, string>
export type Confirmed = Record<string, boolean>
/** An option; `en` is the English original of a translated book term (tooltip). */
export interface Option { value: string; label: string; en?: string }

const opt = (value: string, label: string, en?: string): Option => ({ value, label, en })
/** An option labelled with a book term, its English original kept for the tooltip. */
const termOpt = (code: string, ed?: Edition): Option => opt(code, cap(bookTerm(code, ed)), cap(bookTermEn(code, ed)))

/** The English original to show as a tooltip, or undefined when it reads the same. */
export const enTitle = (shown: string, en: string | undefined) =>
  en && en.toLowerCase() !== shown.toLowerCase() ? en : undefined

// Option lists are functions: their labels follow the current language.

// ---- Representational (ch. 2-3) ----

export const repStructureOptions = (ed: Edition): Option[] => [
  ...['transactional', 'non_transactional', 'bidirectional', 'reactional', 'event', 'mental', 'verbal', 'conversion']
    .map((s) => opt(`narrative:${s}`, `${cap(bookTerm('narrative'))} · ${bookTerm(s, ed)}`,
      `${cap(bookTermEn('narrative'))} · ${bookTermEn(s, ed)}`)),
  ...['classificational', 'analytical', 'symbolic']
    .map((s) => opt(`conceptual:${s}`, `${cap(bookTerm('conceptual'))} · ${bookTerm(s)}`,
      `${cap(bookTermEn('conceptual'))} · ${bookTermEn(s)}`)),
]

export function repStructure(r: RepresentationalResult): string {
  return r.structure_type === 'narrative'
    ? `narrative:${r.narrative_subtype ?? 'non_transactional'}`
    : `conceptual:${r.conceptual_subtype ?? 'symbolic'}`
}

export function applyRep(r: RepresentationalResult, o: Overrides): RepresentationalResult {
  const v = o['rep.structure']
  if (!v) return r
  const [type, sub] = v.split(':') as ['narrative' | 'conceptual', string]
  return {
    ...r,
    structure_type: type,
    narrative_subtype: type === 'narrative' ? sub : null,
    conceptual_subtype: type === 'conceptual' ? sub : null,
  }
}

// ---- Interactive (ch. 4-5) ----

export const gazeOptions = () => ['demand', 'offer'].map((g) => termOpt(g))
export const distanceOptions = () => ['intimate', 'personal', 'social', 'public', 'very_public'].map((d) => termOpt(d))
export const verticalOptions = () => ['high', 'eye_level', 'low'].map((v) => termOpt(v))
export const horizontalOptions = () => ['frontal', 'oblique'].map((h) => termOpt(h))

const POWER = { high: 'viewer_power', eye_level: 'equality', low: 'subject_power' } as const
const INVOLVEMENT = { frontal: 'high', oblique: 'low' } as const

/** Majority gaze over the faces; null when there are none (pp.117-119). */
export function contactOf(faces: FaceAnalysis[]): 'demand' | 'offer' | null {
  if (!faces.length) return null
  const demand = faces.filter((f) => f.gaze_type === 'demand').length
  return demand > faces.length / 2 ? 'demand' : 'offer'
}

/** Social distance of the main figure: the largest face, else the body. */
export function mainDistance(r: InteractiveResult): string | null {
  if (r.faces.length) {
    const main = [...r.faces].sort((a, b) =>
      (b.face_bbox[3] - b.face_bbox[1]) - (a.face_bbox[3] - a.face_bbox[1]))[0]
    return main.social_distance
  }
  return r.main_social_distance ?? null
}

export function applyInt(r: InteractiveResult, o: Overrides): InteractiveResult {
  const faces = r.faces.map((f) => {
    const g = o[`int.face.${f.face_id}.gaze`]
    return g ? { ...f, gaze_type: g as FaceAnalysis['gaze_type'] } : f
  })
  const vertical = (o['int.vertical'] ?? r.vertical_angle) as InteractiveResult['vertical_angle']
  const horizontal = (o['int.horizontal'] ?? r.horizontal_angle) as InteractiveResult['horizontal_angle']
  return {
    ...r,
    faces,
    vertical_angle: vertical,
    power_relation: POWER[vertical],
    horizontal_angle: horizontal,
    involvement: INVOLVEMENT[horizontal],
    main_social_distance: o['int.distance'] ?? r.main_social_distance ?? mainDistance(r),
  }
}

// ---- Compositional (ch. 6) ----

export function compStructureOptions(ed: Edition): Option[] {
  const centred = cap(bookTerm('centred'))
  const centredEn = cap(bookTermEn('centred'))
  const pol = cap(bookTerm('polarized', ed))
  const polEn = cap(bookTermEn('polarized', ed))
  const c = (sub: string, note = '') =>
    opt(`centred:${sub}`, `${centred} · ${bookTerm(sub)}${note}`, `${centredEn} · ${bookTermEn(sub)}`)
  const p = (axes: string, label: string, en: string) => opt(`polarized:${axes}`, `${pol} · ${label}`, `${polEn} · ${en}`)
  return [
    c('centre_margin'),
    c('circular', ed === '3rd' ? ` ${t('inspector.ed2')}` : ''),
    c('triptych'),
    p('given_new', bookTerm('given_new'), bookTermEn('given_new')),
    p('ideal_real', bookTerm('ideal_real'), bookTermEn('ideal_real')),
    p('given_new+ideal_real', t('inspector.and', { a: bookTerm('given_new'), b: bookTerm('ideal_real') }),
      `${bookTermEn('given_new')} and ${bookTermEn('ideal_real')}`),
  ]
}

/** Reading-path shapes; the rules never assign "spiral", which the analyst can set. */
export const pathOptions = () => ['linear_lr', 'linear_rl', 'linear_tb', 'z_pattern', 'circular', 'spiral', 'irregular']
  .map((p) => opt(p, p === 'spiral' ? t('inspector.path.spiral', { spiral: cap(bookTerm(p)) }) : human(p), bookTermEn(p)))

export function compStructure(r: CompositionalResult): string {
  if (r.composition_type === 'centred') return `centred:${r.centred_subtype ?? 'centre_margin'}`
  const axes = r.polarization_axes ?? []
  return axes.length ? `polarized:${axes.join('+')}` : 'polarized:given_new'
}

export function applyComp(r: CompositionalResult, o: Overrides): CompositionalResult {
  let out = r
  const v = o['comp.structure']
  if (v) {
    const [type, rest] = v.split(':')
    if (type === 'centred') {
      out = {
        ...out,
        composition_type: 'centred',
        centred_subtype: rest,
        polarization_axes: null,
        has_triptych: rest === 'triptych',
        triptych_orientation: rest === 'triptych' ? (r.triptych_orientation ?? 'horizontal') : null,
        dominant_structure: rest,
      }
    } else {
      const axes = rest.split('+')
      out = {
        ...out,
        composition_type: 'polarized',
        centred_subtype: null,
        polarization_axes: axes,
        has_triptych: false,
        triptych_orientation: null,
        dominant_structure: axes.length > 1 ? 'mixed' : axes[0],
      }
    }
  }
  const vt = out.verbal_text
  if (vt?.has_text) {
    const pick = <K extends 'ideal_real' | 'given_new' | 'framing' | 'salience'>(k: K) =>
      (o[`txt.${k}`] ?? vt[k]) as VerbalText[K]
    out = {
      ...out,
      verbal_text: { ...vt, ideal_real: pick('ideal_real'), given_new: pick('given_new'), framing: pick('framing'), salience: pick('salience') },
    }
  }
  const tech = o['mat.technology']
  if (tech && out.materiality) out = { ...out, materiality: { ...out.materiality, technology: tech as Technology } }
  const path = o['comp.path']
  if (path) {
    out = {
      ...out,
      reading_path: { ...out.reading_path, path_shape: path, is_linear: path.startsWith('linear') },
    }
  }
  return out
}

// ---- Materiality (ch. 7) ----

export const techOptions = () => ['hand', 'recording', 'synthesizing'].map((x) => termOpt(x))

/** Surfaces of production or reception the analyst can record; the book does not fix a list. */
export const surfaceOptions = () => ['', 'paper', 'canvas', 'wall', 'screen', 'billboard', 'packaging', 'textile', 'other']
  .map((s) => opt(s, s ? t(`inspector.surface.${s}` as 'inspector.surface.paper') : t('inspector.notSet')))

// ---- Verbal text (ch. 6) and image–text relations (Martinec & Salway 2005; Barthes) ----

export const txtIdealRealOptions = () => {
  const p = { ideal: bookTerm('Ideal'), real: bookTerm('Real') }
  return [
    opt('image_ideal_text_real', t('inspector.txt.imageIdeal', p)),
    opt('text_ideal_image_real', t('inspector.txt.textIdeal', p)),
    opt('none', t('inspector.txt.neitherAbove')),
  ]
}
/** Given comes first in the reading direction: on the left, or on the right for right-to-left scripts. */
export function txtGivenNew(rtl: boolean) {
  const [left, right] = [t('inspector.side.left'), t('inspector.side.right')]
  const [first, then] = rtl ? [right, left] : [left, right]
  const p = { given: bookTerm('Given'), new: bookTerm('New'), first, then }
  return [
    opt('image_given_text_new', t('inspector.txt.imageGiven', p)),
    opt('text_given_image_new', t('inspector.txt.textGiven', p)),
    opt('none', t('inspector.txt.neitherBeside')),
  ]
}
export const txtFramingOptions = () => (['segregated', 'separated', 'integrated'] as const)
  .map((f) => opt(f, t(`inspector.txt.${f}`, { term: cap(bookTerm(f)) }), bookTermEn(f)))
export const txtSalienceOptions = () => [opt('image', t('inspector.txt.thePicture')), opt('text', t('inspector.txt.theText'))]

/** Martinec & Salway's status; terms missing from terms.ts fall back to their English code. */
export const txtStatusOptions = () => {
  const equal = cap(bookTerm('equal'))
  const unequal = cap(bookTerm('unequal'))
  return [
    opt('equal_independent', `${equal} · ${bookTerm('independent')}`),
    opt('equal_complementary', `${equal} · ${bookTerm('complementary')}`),
    opt('image_subordinate', t('inspector.status.imageSub', { unequal })),
    opt('text_subordinate', t('inspector.status.textSub', { unequal })),
  ]
}
export const txtLogicOptions = () => {
  const elab = cap(bookTerm('elaboration'))
  const enh = cap(bookTerm('enhancement'))
  const proj = cap(bookTerm('projection'))
  return [
    opt('exposition', `${elab} · ${bookTerm('exposition')}`),
    opt('exemplification', `${elab} · ${bookTerm('exemplification')}`),
    opt('extension', cap(bookTerm('extension'))),
    opt('enhancement_time', `${enh} · ${t('inspector.logic.time')}`),
    opt('enhancement_place', `${enh} · ${t('inspector.logic.place')}`),
    opt('enhancement_reason', `${enh} · ${t('inspector.logic.reason')}`),
    opt('projection_locution', `${proj} · ${t('inspector.logic.locution', { term: bookTerm('locution') })}`),
    opt('projection_idea', `${proj} · ${t('inspector.logic.idea', { term: bookTerm('idea') })}`),
  ]
}
export const txtBarthesOptions = () => [termOpt('anchorage'), termOpt('relay')]

/** Image–text relation fields: coded by the analyst, outside every interpretation text. */
export const RELATION_FIELDS = ['txt.status', 'txt.logic', 'txt.barthes'] as const

/** Fields that describe the image but are not part of any interpretation text. */
export const isTextless = (field: string) =>
  field.startsWith('mat.') || (RELATION_FIELDS as readonly string[]).includes(field) || field === 'txt.suggested_by'

/** Which fields belong to a metafunction (to regenerate only its text). */
export const fieldMeta = (field: string) =>
  field.startsWith('rep.') ? 'representational' : field.startsWith('int.') ? 'interactive' : 'compositional'
