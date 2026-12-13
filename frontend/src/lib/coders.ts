/**
 * Coders and units for the reliability module (pure apart from hashing).
 * A coder is the current session, a project file loaded only for comparison,
 * or the app itself (its automatic labels). A unit is one image, matched
 * across coders by the SHA-256 of its bytes, else by file name.
 */
import type { Project } from './projectFile'
import { codeImage, FIELDS, GAZE_FIELD, matchFaces, type FieldDef, type ImageCoding } from './coding'
import {
  alphaInterval, categories, cohenKappa, confusion, krippendorffAlpha, pairableUnits, percentAgreement, type Matrix,
} from './reliability'
import type { Row } from './corpus'

export interface CodedImage {
  /** SHA-256 of the image bytes (hex); null if it could not be computed. */
  key: string | null
  filename: string
  /** Something an <img> can show: an object URL or a data URL. */
  src: string
  /** Set for images of the current session (to open them in Analyse). */
  imageId?: string
  coding: ImageCoding
}

export type CoderKind = 'app' | 'session' | 'file'

export interface Coder {
  id: string
  name: string
  kind: CoderKind
  images: CodedImage[]
  settings?: Record<string, unknown>
}

export interface Unit {
  filename: string
  src: string
  imageId?: string
  /** One entry per coder, in coder order. */
  byCoder: (CodedImage | null)[]
}

/** Hex SHA-256 of some bytes (Web Crypto: available in the app and in Node). */
export async function sha256(bytes: ArrayBuffer): Promise<string> {
  const h = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Hash of the image behind a URL (object URL or data URL); null on failure. */
export async function hashUrl(url: string): Promise<string | null> {
  try { return await sha256(await (await fetch(url)).arrayBuffer()) } catch { return null }
}

/** A project file as a coder: its images, their review and its analysis settings. */
export async function coderFromProject(p: Project, id: string, name: string): Promise<Coder> {
  const images: CodedImage[] = []
  for (const img of p.images) {
    images.push({
      key: await hashUrl(img.file.data),
      filename: img.file.name,
      src: img.file.data,
      coding: codeImage({
        runs: img.runs ?? {}, overrides: img.overrides ?? {}, confirmed: img.confirmed ?? {}, repEdits: img.repEdits ?? null,
      }),
    })
  }
  return { id, name, kind: 'file', images, settings: p.settings as Record<string, unknown> }
}

/**
 * Match images across coders: same bytes first, then the same file name
 * (case ignored); each coder appears at most once per unit.
 */
export function buildUnits(coders: Coder[]): Unit[] {
  const units: Unit[] = []
  coders.forEach((c, ci) => {
    for (const img of c.images) {
      const free = (u: Unit) => u.byCoder[ci] == null
      const hit = (img.key && units.find((u) => free(u) && u.byCoder.some((x) => x?.key === img.key)))
        || units.find((u) => free(u) && u.byCoder.some((x) => x?.filename.toLowerCase() === img.filename.toLowerCase()))
      if (hit) {
        hit.byCoder[ci] = img
        if (!hit.imageId && img.imageId) { hit.imageId = img.imageId; hit.src = img.src }
      } else {
        const byCoder: (CodedImage | null)[] = coders.map(() => null)
        byCoder[ci] = img
        units.push({ filename: img.filename, src: img.src, imageId: img.imageId, byCoder })
      }
    }
  })
  return units
}

/** The code a coder gives for a field, or null if absent or (when asked) not reviewed. */
function codeOf(c: Coder, img: CodedImage | null, field: string, includeUnreviewed: boolean): string | null {
  if (!img) return null
  if (c.kind === 'app') return img.coding.auto[field] ?? null
  if (!includeUnreviewed && !img.coding.reviewed[field]) return null
  return img.coding.coded[field] ?? null
}

/** Units x coders matrix for an image-level field. */
export function fieldMatrix(units: Unit[], coders: Coder[], field: string, includeUnreviewed: boolean): Matrix {
  return units.map((u) => coders.map((c, ci) => codeOf(c, u.byCoder[ci], field, includeUnreviewed)))
}

export interface GazeUnit { unit: number; face: number }

/**
 * Units x coders matrix for the gaze of each face. Anchor faces come from the
 * first coder that has faces for the image; other coders' faces are matched
 * to them by box overlap, unmatched ones count as missing.
 */
export function gazeMatrix(units: Unit[], coders: Coder[], includeUnreviewed: boolean): { data: Matrix; index: GazeUnit[] } {
  const data: Matrix = []
  const index: GazeUnit[] = []
  units.forEach((u, ui) => {
    const anchor = u.byCoder.find((x) => x && x.coding.faces.length)
    if (!anchor) return
    const boxes = anchor.coding.faces.map((f) => f.bbox)
    const matches = u.byCoder.map((x) => (x ? matchFaces(boxes, x.coding.faces.map((f) => f.bbox)) : null))
    boxes.forEach((_, fi) => {
      data.push(coders.map((c, ci) => {
        const j = matches[ci]?.[fi] ?? -1
        const f = j >= 0 ? u.byCoder[ci]!.coding.faces[j] : null
        if (!f) return null
        if (c.kind === 'app') return f.auto
        return includeUnreviewed || f.reviewed ? f.coded : null
      }))
      index.push({ unit: ui, face: fi })
    })
  })
  return { data, index }
}

export interface PairResult { a: number; b: number; n: number; kappa: number | null; agreement: number | null }

export interface FieldResult {
  field: FieldDef
  /** Units with at least two codes. */
  units: number
  agreement: number | null
  alpha: number | null
  ci: [number, number] | null
  pairs: PairResult[]
  kappaMean: number | null
  categories: string[]
  data: Matrix
  /** Rows of `data` where the coders disagree. */
  disagreements: number[]
  /** For the gaze field: which unit and face each row is. */
  gaze?: GazeUnit[]
}

export function analyseField(field: FieldDef, data: Matrix, coders: Coder[]): FieldResult {
  const opts = { level: field.level, order: field.order }
  const pairs: PairResult[] = []
  for (let a = 0; a < coders.length; a++) {
    for (let b = a + 1; b < coders.length; b++) {
      const ca = data.map((r) => r[a])
      const cb = data.map((r) => r[b])
      const both: Matrix = data.map((r) => [r[a], r[b]]).filter((r) => r[0] != null && r[1] != null)
      pairs.push({ a, b, n: both.length, kappa: cohenKappa(ca, cb, opts), agreement: percentAgreement(both) })
    }
  }
  const ks = pairs.map((p) => p.kappa).filter((k): k is number => k != null)
  return {
    field,
    units: pairableUnits(data),
    agreement: percentAgreement(data),
    alpha: krippendorffAlpha(data, opts),
    ci: alphaInterval(data, opts),
    pairs,
    kappaMean: ks.length ? ks.reduce((s, k) => s + k, 0) / ks.length : null,
    categories: categories(data, opts),
    data,
    disagreements: data.flatMap((r, i) => (new Set(r.filter((v) => v != null)).size > 1 ? [i] : [])),
  }
}

/** Every field, then the per-face gaze (the app gives no surface: its column stays empty there). */
export function analyse(units: Unit[], coders: Coder[], includeUnreviewed: boolean): FieldResult[] {
  const out = FIELDS.map((f) => {
    const data = fieldMatrix(units, coders, f.id, includeUnreviewed)
    return analyseField(f, data, coders)
  })
  const g = gazeMatrix(units, coders, includeUnreviewed)
  out.push({ ...analyseField(GAZE_FIELD, g.data, coders), gaze: g.index })
  return out
}

/** Pair confusion table of a field result. */
export const pairTable = (r: FieldResult, a: number, b: number) =>
  confusion(r.data.map((x) => x[a]), r.data.map((x) => x[b]), r.categories)

/** Analysis settings that differ between coders (they change the automatic labels). */
export function settingsConflicts(coders: Coder[]): string[] {
  const withSettings = coders.filter((c) => c.settings)
  if (withSettings.length < 2) return []
  const keys = new Set(withSettings.flatMap((c) => Object.keys(c.settings!)))
  return [...keys].filter((k) => new Set(withSettings.map((c) => JSON.stringify(c.settings![k] ?? null))).size > 1)
}

const r3 = (v: number | null) => (v == null ? null : Math.round(v * 1000) / 1000)

export const RESULT_COLUMNS = [
  'field', 'level', 'units', 'coders', 'agreement', 'alpha', 'alpha_low', 'alpha_high', 'kappa_mean', 'pairs',
] as const

/** One row per field: the summary table, for a paper or for R. */
export function resultRows(results: FieldResult[], coders: Coder[]): Row[] {
  return results.map((r) => ({
    field: r.field.id,
    level: r.field.level,
    units: r.units,
    coders: coders.map((c) => c.name).join(' | '),
    agreement: r3(r.agreement),
    alpha: r3(r.alpha),
    alpha_low: r3(r.ci?.[0] ?? null),
    alpha_high: r3(r.ci?.[1] ?? null),
    kappa_mean: r3(r.kappaMean),
    pairs: r.pairs.map((p) => `${coders[p.a].name}~${coders[p.b].name}: kappa=${r3(p.kappa) ?? 'NA'}, n=${p.n}`).join('; '),
  }))
}

export const CODING_COLUMNS = ['unit', 'filename', 'face', 'field', 'coder', 'value'] as const

/** Long format, one row per unit x field x coder with a code: to redo the statistics in R. */
export function codingRows(results: FieldResult[], units: Unit[], coders: Coder[]): Row[] {
  const rows: Row[] = []
  for (const r of results) {
    r.data.forEach((codes, i) => {
      const g = r.gaze?.[i]
      const ui = g ? g.unit : i
      codes.forEach((v, ci) => {
        if (v == null) return
        rows.push({
          unit: ui + 1, filename: units[ui].filename, face: g ? g.face + 1 : null,
          field: r.field.id, coder: coders[ci].name, value: v,
        })
      })
    })
  }
  return rows
}
