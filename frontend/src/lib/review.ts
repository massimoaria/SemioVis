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
 */
import type {
  CompositionalResult, Edition, FaceAnalysis, InteractiveResult, RepresentationalResult, Technology,
} from '../types/analysis'
import { cap, human } from './labels'
import { term } from './glossary'

export type Overrides = Record<string, string>
export type Confirmed = Record<string, boolean>
export interface Option { value: string; label: string }

const opt = (value: string, label: string): Option => ({ value, label })

// ---- Representational (ch. 2-3) ----

export const repStructureOptions = (ed: Edition): Option[] => [
  ...['transactional', 'non_transactional', 'bidirectional', 'reactional', 'event', 'mental', 'verbal', 'conversion']
    .map((s) => opt(`narrative:${s}`, `Narrative · ${term(human(s), ed)}`)),
  ...['classificational', 'analytical', 'symbolic']
    .map((s) => opt(`conceptual:${s}`, `Conceptual · ${human(s)}`)),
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

export const GAZE_OPTIONS = [opt('demand', 'Demand'), opt('offer', 'Offer')]
export const DISTANCE_OPTIONS = ['intimate', 'personal', 'social', 'public', 'very_public']
  .map((d) => opt(d, cap(human(d))))
export const VERTICAL_OPTIONS = [opt('high', 'High angle'), opt('eye_level', 'Eye level'), opt('low', 'Low angle')]
export const HORIZONTAL_OPTIONS = [opt('frontal', 'Frontal'), opt('oblique', 'Oblique')]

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

export const compStructureOptions = (ed: Edition): Option[] => [
  opt('centred:centre_margin', 'Centred · centre–margin'),
  opt('centred:circular', ed === '3rd' ? 'Centred · circular (2nd ed.)' : 'Centred · circular'),
  opt('centred:triptych', 'Centred · triptych'),
  opt('polarized:given_new', `${term('Polarized', ed)} · Given–New`),
  opt('polarized:ideal_real', `${term('Polarized', ed)} · Ideal–Real`),
  opt('polarized:given_new+ideal_real', `${term('Polarized', ed)} · Given–New and Ideal–Real`),
]

export const PATH_OPTIONS = ['linear_lr', 'linear_rl', 'linear_tb', 'z_pattern', 'circular', 'spiral', 'irregular']
  .map((p) => opt(p, human(p)))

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

export const TECH_OPTIONS = [opt('hand', 'Hand'), opt('recording', 'Recording'), opt('synthesizing', 'Synthesizing')]

/** Surfaces of production or reception the analyst can record; the book does not fix a list. */
export const SURFACE_OPTIONS = ['', 'paper', 'canvas', 'wall', 'screen', 'billboard', 'packaging', 'textile', 'other']
  .map((s) => opt(s, s ? cap(s) : 'Not set'))

/** Materiality fields describe the image but are not part of any interpretation text. */
export const isTextless = (field: string) => field.startsWith('mat.')

/** Which fields belong to a metafunction (to regenerate only its text). */
export const fieldMeta = (field: string) =>
  field.startsWith('rep.') ? 'representational' : field.startsWith('int.') ? 'interactive' : 'compositional'
