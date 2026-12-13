/**
 * Agreement statistics for coded categories (pure, no app types). The data
 * are a units x coders matrix of category codes, null where a coder gave no
 * (usable) code. Kress & van Leeuwen give no reliability estimates: this is
 * a methodological addition (tasks/todo.md, F7; docs/theory.md, Reliability).
 *
 * - Percent agreement: agreeing pairs of codes within units / all such pairs.
 * - Cohen's kappa (Cohen 1960) for one pair of coders, with quadratic weights
 *   for ordinal scales (Cohen 1968).
 * - Krippendorff's alpha, nominal and ordinal, for any number of coders and
 *   missing data, from the coincidence matrix (Krippendorff, Content Analysis,
 *   2004/2018; "Computing Krippendorff's alpha-reliability", 2011).
 * - 95% interval for alpha: percentile bootstrap over units (implementation
 *   choice; units are resampled, as recommended by Zapf et al. 2016).
 */

import { num, t } from '../i18n'

export type Matrix = (string | null)[][]

export interface ScaleOpts {
  level: 'nominal' | 'ordinal'
  /** Category order of an ordinal scale; unknown codes go after, sorted. */
  order?: string[]
}

/** Categories in scale order: the given order, then any other code seen. */
export function categories(data: Matrix, opts: ScaleOpts): string[] {
  const seen = new Set<string>()
  for (const row of data) for (const v of row) if (v != null) seen.add(v)
  const known = (opts.order ?? []).filter((c) => opts.level === 'ordinal' || seen.has(c))
  const rest = [...seen].filter((c) => !known.includes(c)).sort()
  return [...known, ...rest]
}

/** Units with at least two codes: only these can show agreement. */
export function pairableUnits(data: Matrix): number {
  return data.filter((row) => row.filter((v) => v != null).length >= 2).length
}

/** Share of agreeing pairs of codes, pooled over units; null without pairs. */
export function percentAgreement(data: Matrix): number | null {
  let agree = 0
  let pairs = 0
  for (const row of data) {
    const vs = row.filter((v): v is string => v != null)
    for (let i = 0; i < vs.length; i++) {
      for (let j = i + 1; j < vs.length; j++) {
        pairs++
        if (vs[i] === vs[j]) agree++
      }
    }
  }
  return pairs ? agree / pairs : null
}

/** Cross-tabulation of two coders over the units both coded. */
export function confusion(a: (string | null)[], b: (string | null)[], cats: string[]): number[][] {
  const idx = new Map(cats.map((c, i) => [c, i]))
  const m = cats.map(() => cats.map(() => 0))
  a.forEach((x, u) => {
    const y = b[u]
    if (x == null || y == null) return
    const i = idx.get(x)
    const j = idx.get(y)
    if (i != null && j != null) m[i][j]++
  })
  return m
}

/**
 * Cohen's kappa for two coders (units coded by both). Quadratic weights on
 * an ordinal scale use the rank distance over the whole scale. Null when it
 * is undefined: fewer than two units, or chance agreement of 1.
 */
export function cohenKappa(a: (string | null)[], b: (string | null)[], opts: ScaleOpts): number | null {
  const cats = categories([...a.map((v, u) => [v, b[u]])], opts)
  const m = confusion(a, b, cats)
  const n = m.flat().reduce((s, x) => s + x, 0)
  if (n < 2) return null
  const k = cats.length
  const w = (i: number, j: number) =>
    opts.level === 'ordinal' ? (k > 1 ? 1 - ((i - j) / (k - 1)) ** 2 : 1) : i === j ? 1 : 0
  const row = m.map((r) => r.reduce((s, x) => s + x, 0) / n)
  const col = cats.map((_, j) => m.reduce((s, r) => s + r[j], 0) / n)
  let po = 0
  let pe = 0
  for (let i = 0; i < k; i++) {
    for (let j = 0; j < k; j++) {
      po += w(i, j) * m[i][j] / n
      pe += w(i, j) * row[i] * col[j]
    }
  }
  if (Math.abs(1 - pe) < 1e-12) return null
  return (po - pe) / (1 - pe)
}

/** Coincidence matrix (Krippendorff): within each unit, every ordered pair of codes weighs 1/(m-1). */
export function coincidences(data: Matrix, cats: string[]): number[][] {
  const idx = new Map(cats.map((c, i) => [c, i]))
  const o = cats.map(() => cats.map(() => 0))
  for (const row of data) {
    const vs = row.filter((v): v is string => v != null).map((v) => idx.get(v)!)
    const m = vs.length
    if (m < 2) continue
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < m; j++) if (i !== j) o[vs[i]][vs[j]] += 1 / (m - 1)
    }
  }
  return o
}

/**
 * Krippendorff's alpha. Null when undefined: no pairable codes, or a single
 * category observed (no expected disagreement).
 */
export function krippendorffAlpha(data: Matrix, opts: ScaleOpts): number | null {
  const cats = categories(data, opts)
  const o = coincidences(data, cats)
  const nc = o.map((r) => r.reduce((s, x) => s + x, 0))
  const n = nc.reduce((s, x) => s + x, 0)
  if (n <= 1) return null
  const k = cats.length
  const d2 = (c: number, kk: number) => {
    if (c === kk) return 0
    if (opts.level === 'nominal') return 1
    const [lo, hi] = c < kk ? [c, kk] : [kk, c]
    let s = 0
    for (let g = lo; g <= hi; g++) s += nc[g]
    return (s - (nc[c] + nc[kk]) / 2) ** 2
  }
  let obs = 0
  let exp = 0
  for (let c = 0; c < k; c++) {
    for (let kk = 0; kk < k; kk++) {
      const d = d2(c, kk)
      obs += o[c][kk] * d
      exp += nc[c] * nc[kk] * d
    }
  }
  if (exp <= 0) return null
  return 1 - (n - 1) * obs / exp
}

/** Small seeded PRNG (mulberry32): the same data give the same interval. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const quantile = (sorted: number[], p: number) => {
  const h = (sorted.length - 1) * p
  const lo = Math.floor(h)
  return sorted[lo] + (sorted[Math.ceil(h)] - sorted[lo]) * (h - lo)
}

/**
 * 95% percentile bootstrap interval for alpha, resampling pairable units.
 * Implementation choices: 1000 resamples, seed 1; null when fewer than 5
 * pairable units or when alpha is undefined in more than 10% of resamples.
 */
export function alphaInterval(data: Matrix, opts: ScaleOpts, reps = 1000, seed = 1): [number, number] | null {
  const units = data.filter((row) => row.filter((v) => v != null).length >= 2)
  if (units.length < 5) return null
  const scale: ScaleOpts = { ...opts, order: categories(data, opts) }
  const next = rng(seed)
  const out: number[] = []
  for (let r = 0; r < reps; r++) {
    const sample: Matrix = units.map(() => units[Math.floor(next() * units.length)])
    const a = krippendorffAlpha(sample, scale)
    if (a != null) out.push(a)
  }
  if (out.length < reps * 0.9) return null
  out.sort((x, y) => x - y)
  return [quantile(out, 0.025), quantile(out, 0.975)]
}

/** Krippendorff's conventions for alpha (2004/2018): not a rule, a reading aid. */
export function alphaReading(a: number | null): string {
  if (a == null) return t('reliability.notDefined')
  if (a >= 0.8) return t('reliability.alpha.reliable', { a: num(0.8, 3) })
  if (a >= 0.667) return t('reliability.alpha.tentative', { lo: num(0.667, 3), hi: num(0.8, 3) })
  return t('reliability.alpha.unreliable', { lo: num(0.667, 3) })
}

/** Landis & Koch (1977) bands for kappa: a convention, not a rule. */
export function kappaReading(k: number | null): string {
  if (k == null) return t('reliability.notDefined')
  if (k < 0) return t('reliability.kappa.poor')
  if (k <= 0.2) return t('reliability.kappa.slight')
  if (k <= 0.4) return t('reliability.kappa.fair')
  if (k <= 0.6) return t('reliability.kappa.moderate')
  if (k <= 0.8) return t('reliability.kappa.substantial')
  return t('reliability.kappa.almostPerfect')
}
