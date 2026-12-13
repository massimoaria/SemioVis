import { describe, expect, it } from 'vitest'
import {
  alphaInterval, alphaReading, categories, cohenKappa, confusion, kappaReading, krippendorffAlpha,
  pairableUnits, percentAgreement, rng, type Matrix,
} from './reliability'
import { codeImage, iou, matchFaces } from './coding'

/** Krippendorff (2011), "Computing Krippendorff's alpha-reliability": 4 coders, 12 units, missing data. */
const CODERS = [
  [1, 2, 3, 3, 2, 1, 4, 1, 2, null, null, null],
  [1, 2, 3, 3, 2, 2, 4, 1, 2, 5, null, 3],
  [null, 3, 3, 3, 2, 3, 4, 2, 2, 5, 1, null],
  [1, 2, 3, 3, 2, 4, 4, 1, 2, 5, 1, null],
]
const K2011: Matrix = CODERS[0].map((_, u) => CODERS.map((c) => (c[u] == null ? null : String(c[u]))))
const SCALE = ['1', '2', '3', '4', '5']

describe('Krippendorff alpha', () => {
  it('matches the published example (nominal .743, ordinal .815; irr::kripp.alpha agrees)', () => {
    expect(krippendorffAlpha(K2011, { level: 'nominal' })).toBeCloseTo(0.7434211, 6)
    expect(krippendorffAlpha(K2011, { level: 'ordinal', order: SCALE })).toBeCloseTo(0.8153875, 6)
  })

  it('does not depend on the order of coders or units', () => {
    const shuffled = [...K2011].reverse().map((row) => [...row].reverse())
    expect(krippendorffAlpha(shuffled, { level: 'nominal' })).toBeCloseTo(0.7434211, 6)
    expect(krippendorffAlpha(shuffled, { level: 'ordinal', order: SCALE })).toBeCloseTo(0.8153875, 6)
  })

  it('is 1 for perfect agreement and undefined with a single category or no pairs', () => {
    expect(krippendorffAlpha([['a', 'a'], ['b', 'b'], ['a', 'a']], { level: 'nominal' })).toBe(1)
    expect(krippendorffAlpha([['a', 'a'], ['a', 'a']], { level: 'nominal' })).toBeNull()
    expect(krippendorffAlpha([['a', null], [null, 'b']], { level: 'nominal' })).toBeNull()
  })

  it('ignores units with a single code', () => {
    const extra: Matrix = [...K2011, ['9', null, null, null]]
    expect(krippendorffAlpha(extra, { level: 'nominal' })).toBeCloseTo(0.7434211, 6)
  })
})

describe('Cohen kappa', () => {
  it('matches the textbook 2x2 example (po .70, pe .50, kappa .40)', () => {
    const a: string[] = []
    const b: string[] = []
    const add = (x: string, y: string, n: number) => { for (let i = 0; i < n; i++) { a.push(x); b.push(y) } }
    add('yes', 'yes', 20); add('yes', 'no', 5); add('no', 'yes', 10); add('no', 'no', 15)
    expect(cohenKappa(a, b, { level: 'nominal' })).toBeCloseTo(0.4, 10)
  })

  it('matches irr::kappa2, unweighted and squared weights', () => {
    const a = [1, 2, 3, 1, 2, 3, 1, 2, 3, 2, 1, 3].map(String)
    const b = [1, 2, 2, 1, 3, 3, 2, 2, 3, 2, 1, 1].map(String)
    expect(cohenKappa(a, b, { level: 'nominal' })).toBeCloseTo(0.5, 6)
    expect(cohenKappa(a, b, { level: 'ordinal', order: ['1', '2', '3'] })).toBeCloseTo(0.5333333, 6)
  })

  it('uses only units coded by both and is undefined when chance agreement is 1', () => {
    expect(cohenKappa(['a', 'b', null, 'a'], ['a', 'b', 'b', null], { level: 'nominal' })).toBe(1)
    expect(cohenKappa(['a', 'a', 'a'], ['a', 'a', 'a'], { level: 'nominal' })).toBeNull()
    expect(cohenKappa(['a'], ['a'], { level: 'nominal' })).toBeNull()
  })
})

describe('agreement helpers', () => {
  it('pools agreeing pairs over units', () => {
    // unit 1: 3 codes, pairs a-a, a-b, a-b -> 1 of 3; unit 2: 1 of 1; unit 3: no pair
    expect(percentAgreement([['a', 'a', 'b'], ['c', 'c', null], ['d', null, null]])).toBeCloseTo(0.5, 10)
    expect(percentAgreement([['a', null]])).toBeNull()
    expect(pairableUnits([['a', 'a', 'b'], ['c', 'c', null], ['d', null, null]])).toBe(2)
  })

  it('keeps the ordinal scale order and puts unknown codes after it', () => {
    expect(categories([['low', 'zzz'], ['high', null]], { level: 'ordinal', order: ['high', 'eye_level', 'low'] }))
      .toEqual(['high', 'eye_level', 'low', 'zzz'])
    expect(categories([['b', 'a']], { level: 'nominal', order: ['c', 'b'] })).toEqual(['b', 'a'])
  })

  it('cross-tabulates two coders', () => {
    expect(confusion(['a', 'a', 'b', null], ['a', 'b', 'b', 'a'], ['a', 'b'])).toEqual([[1, 1], [0, 1]])
  })

  it('gives readings at the documented thresholds', () => {
    expect(alphaReading(0.8)).toMatch(/^Reliable/)
    expect(alphaReading(0.7)).toMatch(/^Tentative/)
    expect(alphaReading(0.5)).toMatch(/^Not reliable/)
    expect(kappaReading(0.61)).toBe('Substantial')
    expect(kappaReading(-0.1)).toBe('Poor')
    expect(kappaReading(null)).toBe('Not defined')
  })
})

describe('bootstrap interval', () => {
  it('is reproducible and contains the estimate', () => {
    const opts = { level: 'nominal' as const }
    const ci = alphaInterval(K2011, opts)!
    expect(ci).toEqual(alphaInterval(K2011, opts))
    expect(ci[0]).toBeLessThanOrEqual(0.7434211)
    expect(ci[1]).toBeGreaterThanOrEqual(0.7434211)
    expect(ci[1]).toBeLessThanOrEqual(1)
  })

  it('is not given for fewer than 5 pairable units', () => {
    expect(alphaInterval(K2011.slice(0, 4), { level: 'nominal' })).toBeNull()
  })

  it('uses a seeded generator in [0, 1)', () => {
    const a = rng(7)
    const b = rng(7)
    const xs = Array.from({ length: 50 }, () => a())
    expect(xs).toEqual(Array.from({ length: 50 }, () => b()))
    expect(xs.every((x) => x >= 0 && x < 1)).toBe(true)
  })
})

describe('coding of an image', () => {
  const rep = { structure_type: 'narrative', narrative_subtype: 'transactional', conceptual_subtype: null, participants: [], vectors: [] }
  const int = {
    faces: [
      { face_id: 0, face_bbox: [0.1, 0.1, 0.3, 0.3], gaze_type: 'demand' },
      { face_id: 1, face_bbox: [0.6, 0.1, 0.8, 0.3], gaze_type: 'offer' },
    ],
    vertical_angle: 'eye_level', horizontal_angle: 'frontal', main_social_distance: 'personal',
  }
  const comp = {
    composition_type: 'centred', centred_subtype: 'centre_margin', polarization_axes: null,
    reading_path: { path_shape: 'z_pattern' }, materiality: { technology: 'recording' },
  }
  const runs = { representational: { result: rep }, interactive: { result: int }, compositional: { result: comp } }

  it('separates automatic codes, reviewed codes and the review state', () => {
    const c = codeImage({
      runs,
      overrides: { 'int.vertical': 'low', 'int.face.1.gaze': 'demand', 'mat.surface': 'paper' },
      confirmed: { 'rep.structure': true, 'int.face.0.gaze': true },
      repEdits: null,
    })
    expect(c.auto['rep.structure']).toBe('narrative:transactional')
    expect(c.auto['int.contact']).toBe('offer') // 1 of 2 faces demand: not a majority
    expect(c.coded['int.contact']).toBe('demand')
    expect(c.reviewed['int.contact']).toBe(true) // both faces reviewed
    expect(c.auto['int.vertical']).toBe('eye_level')
    expect(c.coded['int.vertical']).toBe('low')
    expect(c.reviewed['int.vertical']).toBe(true)
    expect(c.reviewed['int.horizontal']).toBe(false)
    expect(c.coded['comp.structure']).toBe('centred:centre_margin')
    expect(c.coded['comp.path']).toBe('z_pattern')
    expect(c.auto['mat.surface']).toBeNull()
    expect(c.coded['mat.surface']).toBe('paper')
    expect(c.faces.map((f) => [f.auto, f.coded, f.reviewed])).toEqual([['demand', 'demand', true], ['offer', 'demand', true]])
  })

  it('gives null codes for a metafunction not analysed', () => {
    const c = codeImage({ runs: { representational: { result: rep } }, overrides: {}, confirmed: {}, repEdits: null })
    expect(c.coded['int.contact']).toBeNull()
    expect(c.coded['comp.structure']).toBeNull()
    expect(c.faces).toEqual([])
  })
})

describe('face matching', () => {
  it('computes IoU and matches greedily above the threshold', () => {
    expect(iou([0, 0, 1, 1], [0, 0, 1, 1])).toBe(1)
    expect(iou([0, 0, 1, 1], [2, 2, 3, 3])).toBe(0)
    expect(iou([0, 0, 2, 1], [1, 0, 3, 1])).toBeCloseTo(1 / 3, 10)
    const anchor = [[0, 0, 1, 1], [5, 5, 6, 6], [10, 10, 11, 11]]
    const other = [[5.1, 5, 6.1, 6], [0.05, 0, 1.05, 1]]
    expect(matchFaces(anchor, other)).toEqual([1, 0, -1])
  })
})
