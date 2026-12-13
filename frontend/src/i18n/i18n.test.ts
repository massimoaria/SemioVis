import { describe, expect, it } from 'vitest'
import { LANGS } from './core'
import { CATALOGS } from '.'
import { TERMS } from './terms'

const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()

describe('translations', () => {
  for (const [name, cat] of Object.entries(CATALOGS)) {
    it(`${name}: every language has the same placeholders and no empty text`, () => {
      for (const [key, en] of Object.entries(cat.en as Record<string, string>)) {
        for (const l of LANGS) {
          const s = (cat[l] as Record<string, string>)[key]
          expect(s, `${l} ${key}`).toBeTruthy()
          expect(holes(s), `${l} ${key}`).toEqual(holes(en))
        }
      }
    })
  }
  it('no key is in two catalogs', () => {
    const seen = new Map<string, string>()
    for (const [name, cat] of Object.entries(CATALOGS)) {
      for (const key of Object.keys(cat.en)) {
        expect(seen.get(key), `${key} in ${name}`).toBeUndefined()
        seen.set(key, name)
      }
    }
  })
  it('terms: four non-empty renderings each', () => {
    for (const [code, row] of Object.entries(TERMS)) {
      expect(row.length, code).toBe(4)
      for (const s of row) expect(s.trim(), code).not.toBe('')
    }
  })
})
