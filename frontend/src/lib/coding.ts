/**
 * The coding of one image, field by field, for the reliability module: the
 * automatic label, the label after the analyst's review, and whether the
 * analyst reviewed it (confirmed or changed it). Values are machine codes
 * ("narrative:transactional", "eye_level"), the same in both editions.
 */
import type {
  CompositionalResult, InteractiveResult, Meta, RepresentationalResult,
} from '../types/analysis'
import { effective, type Reviewable } from './effective'
import { compStructure, contactOf, repStructure } from './review'

export type Level = 'nominal' | 'ordinal'

export interface FieldDef {
  id: string
  label: string
  meta: Meta | 'materiality' | 'text'
  level: Level
  /** Scale order of an ordinal field. */
  order?: string[]
  /** False when the app gives no label (only analysts code it). */
  auto: boolean
}

/** Image-level fields compared across coders (see tasks/todo.md, F7). */
export const FIELDS: FieldDef[] = [
  { id: 'rep.structure', label: 'Representational structure', meta: 'representational', level: 'nominal', auto: true },
  { id: 'int.contact', label: 'Contact (majority gaze)', meta: 'interactive', level: 'nominal', auto: true },
  {
    id: 'int.distance', label: 'Social distance', meta: 'interactive', level: 'ordinal', auto: true,
    order: ['intimate', 'personal', 'social', 'public', 'very_public'],
  },
  {
    id: 'int.vertical', label: 'Vertical angle', meta: 'interactive', level: 'ordinal', auto: true,
    order: ['high', 'eye_level', 'low'],
  },
  { id: 'int.horizontal', label: 'Horizontal angle', meta: 'interactive', level: 'nominal', auto: true },
  { id: 'comp.structure', label: 'Composition', meta: 'compositional', level: 'nominal', auto: true },
  { id: 'comp.path', label: 'Reading path', meta: 'compositional', level: 'nominal', auto: true },
  { id: 'mat.technology', label: 'Production technology', meta: 'materiality', level: 'nominal', auto: true },
  { id: 'mat.surface', label: 'Surface', meta: 'materiality', level: 'nominal', auto: false },
  { id: 'txt.ideal_real', label: 'Text and picture: Ideal–Real', meta: 'text', level: 'nominal', auto: true },
  { id: 'txt.given_new', label: 'Text and picture: Given–New', meta: 'text', level: 'nominal', auto: true },
  { id: 'txt.framing', label: 'Text and picture: framing', meta: 'text', level: 'nominal', auto: true },
  { id: 'txt.salience', label: 'Most salient: text or picture', meta: 'text', level: 'nominal', auto: true },
  { id: 'txt.status', label: 'Image–text status', meta: 'text', level: 'nominal', auto: false },
  { id: 'txt.logic', label: 'Image–text relation', meta: 'text', level: 'nominal', auto: false },
  { id: 'txt.barthes', label: 'Anchorage or relay', meta: 'text', level: 'nominal', auto: false },
]

/** Fields only analysts code (the app gives no value). */
const ANALYST_ONLY = FIELDS.filter((f) => !f.auto).map((f) => f.id)

/** Secondary units: the gaze of each face, matched across coders by box overlap. */
export const GAZE_FIELD: FieldDef = {
  id: 'int.face.gaze', label: 'Gaze, per face', meta: 'interactive', level: 'nominal', auto: true,
}

/** Implementation choice (not in the book): two boxes show the same face when IoU >= 0.5. */
export const FACE_IOU = 0.5

export type Codes = Record<string, string | null>

export interface FaceCoding {
  bbox: [number, number, number, number]
  auto: string | null
  coded: string | null
  reviewed: boolean
}

export interface ImageCoding {
  auto: Codes
  coded: Codes
  reviewed: Record<string, boolean>
  faces: FaceCoding[]
}

const reviewedField = (e: Reviewable & { confirmed: Record<string, boolean> }, f: string) =>
  Boolean(e.confirmed[f]) || e.overrides[f] != null

function codesOf(e: Reviewable): Codes {
  const rep = effective(e, 'representational') as RepresentationalResult | null
  const int = effective(e, 'interactive') as InteractiveResult | null
  const comp = effective(e, 'compositional') as CompositionalResult | null
  const surface = e.overrides['mat.surface']
  const vt = comp?.verbal_text?.has_text ? comp.verbal_text : null
  const rel = (k: string) => e.overrides[k] || null
  return {
    'rep.structure': rep ? repStructure(rep) : null,
    // No face looks at the viewer: an offer (2nd ed. p. 119; 3rd ed. p. 118), as in the corpus CSV.
    'int.contact': int ? (contactOf(int.faces) ?? 'offer') : null,
    'int.distance': int?.main_social_distance ?? null,
    'int.vertical': int?.vertical_angle ?? null,
    'int.horizontal': int?.horizontal_angle ?? null,
    'comp.structure': comp ? compStructure(comp) : null,
    'comp.path': comp?.reading_path?.path_shape ?? null,
    'mat.technology': comp?.materiality?.technology ?? null,
    'mat.surface': surface ? surface : null,
    'txt.ideal_real': vt?.ideal_real ?? null,
    'txt.given_new': vt?.given_new ?? null,
    'txt.framing': vt?.framing ?? null,
    'txt.salience': vt?.salience ?? null,
    'txt.status': rel('txt.status'),
    'txt.logic': rel('txt.logic'),
    'txt.barthes': rel('txt.barthes'),
  }
}

/**
 * The coding of an image. The automatic codes are the results with no review
 * applied (computed the same way, so an untouched field has auto === coded).
 */
export function codeImage(e: Reviewable & { confirmed: Record<string, boolean> }): ImageCoding {
  const auto = codesOf({ runs: e.runs, overrides: {}, repEdits: null })
  for (const f of ANALYST_ONLY) auto[f] = null
  const coded = codesOf(e)
  const autoInt = e.runs.interactive?.result as InteractiveResult | undefined
  const faceIds = (autoInt?.faces ?? []).map((f) => `int.face.${f.face_id}.gaze`)
  const reviewed: Record<string, boolean> = {}
  for (const f of FIELDS) {
    reviewed[f.id] = f.id === 'int.contact'
      ? faceIds.length > 0 && faceIds.every((id) => reviewedField(e, id))
      : reviewedField(e, f.id)
  }
  const faces: FaceCoding[] = (autoInt?.faces ?? []).map((f) => {
    const id = `int.face.${f.face_id}.gaze`
    return { bbox: f.face_bbox, auto: f.gaze_type, coded: e.overrides[id] ?? f.gaze_type, reviewed: reviewedField(e, id) }
  })
  return { auto, coded, reviewed, faces }
}

/** Intersection over union of two [x1, y1, x2, y2] boxes. */
export function iou(a: number[], b: number[]): number {
  const w = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]))
  const h = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]))
  const inter = w * h
  const union = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter
  return union > 0 ? inter / union : 0
}

/**
 * Match the faces of another coder to anchor faces: greedy, best overlap
 * first, each face used once. Returns, for each anchor, the index of its
 * match in `other` or -1.
 */
export function matchFaces(anchor: number[][], other: number[][], min = FACE_IOU): number[] {
  const pairs: [number, number, number][] = []
  anchor.forEach((a, i) => other.forEach((b, j) => {
    const v = iou(a, b)
    if (v >= min) pairs.push([v, i, j])
  }))
  pairs.sort((x, y) => y[0] - x[0])
  const out = anchor.map(() => -1)
  const used = new Set<number>()
  for (const [, i, j] of pairs) {
    if (out[i] !== -1 || used.has(j)) continue
    out[i] = j
    used.add(j)
  }
  return out
}
