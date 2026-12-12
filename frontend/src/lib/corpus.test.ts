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

import type { ImageEntry } from '../store/analysisStore'
import { corpusJson, participantRows, rowOf, zoneRows } from './corpus'

const run = (result: unknown) => ({ state: 'done', result })
function entry(overrides: Record<string, string> = {}): ImageEntry {
  return {
    meta: { image_id: 'a', filename: 'a.jpg', width: 100, height: 80 },
    overrides, confirmed: {}, repEdits: null, revised: {},
    runs: {
      representational: run({
        structure_type: 'narrative', narrative_subtype: 'reactional', vectors: [],
        participants: [{ label: 'person', confidence: 0.91234, bbox: [0.1, 0.2, 0.5, 0.9], is_human: true, is_animal: false, roles: ['Reacter'] }],
      }),
      interactive: run(null),
      compositional: run({
        composition_type: 'centred', centred_subtype: 'centre_margin', polarization_axes: null,
        reading_path: { path_shape: 'irregular', waypoints: [], is_linear: false },
        framing: { disconnection_score: 0.1, connection_score: 0.5 },
        saliency_map: [[1]],
        zones: [{ zone_id: 'z1', position_label: 'center', semiotic_label: 'Centre', mean_saliency: 0.5, visual_weight: 0.4,
          information_value_score: 0.3, color_temperature: 'warm', tonal_contrast: 0.1, colour_contrast: 0.2,
          sharpness: 0.3, foreground_ratio: 0.4, object_count: 1, has_human_figure: true }],
        colour_profile: { value: 0.6, saturation: 0.3, purity: null, modulation: 0.5, differentiation: 0.2, hue: null, luminosity: 0, chromatic_share: 0 },
        materiality: { technology: 'recording', confidence: 'low', scores: {}, cues: [], measures: {} },
      }),
    },
  } as unknown as ImageEntry
}

describe('corpus export', () => {
  it('adds colour and materiality, with the analyst choice', () => {
    const row = rowOf(entry({ 'mat.technology': 'hand', 'mat.surface': 'canvas' }))
    expect(row.technology).toBe('hand')
    expect(row.surface).toBe('canvas')
    expect(row.colour_value).toBe(0.6)
    expect(row.colour_purity).toBeNull()
  })

  it('writes one row per participant and per zone', () => {
    const [p] = participantRows([entry()])
    expect(p).toMatchObject({ filename: 'a.jpg', participant: 1, kind: 'human', roles: 'Reacter', confidence: 0.912, x2: 0.5 })
    const [z] = zoneRows([entry()])
    expect(z).toMatchObject({ zone: 'z1', semiotic_label: 'Centre', human_figure: 1 })
  })

  it('exports JSON without the saliency map', () => {
    const j = JSON.parse(corpusJson([entry()], '3rd'))
    expect(j.edition).toBe('3rd')
    expect(j.images[0].compositional.saliency_map).toBeUndefined()
    expect(j.images[0].compositional.zones).toHaveLength(1)
  })
})
