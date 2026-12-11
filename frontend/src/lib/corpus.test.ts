import { describe, expect, it } from 'vitest'
import { COLUMNS, toCsv } from './corpus'

describe('toCsv', () => {
  it('quotes, escapes and neutralises formulas', () => {
    const row = Object.fromEntries(COLUMNS.map((c) => [c, null])) as Record<string, string | number | null>
    row.filename = 'a, "b".jpg'
    row.width = 800
    row.context = '=HYPERLINK("x")'
    const [head, line] = toCsv([row]).split('\r\n')
    expect(head.split(',')).toEqual([...COLUMNS])
    expect(line.startsWith('"a, ""b"".jpg",800,')).toBe(true)
    expect(line.endsWith(`"'=HYPERLINK(""x"")"`)).toBe(true)
  })
})
