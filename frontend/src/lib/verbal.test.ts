import { describe, expect, it } from 'vitest'
import { applyComp, isTextless, txtGivenNew } from './review'
import { codeImage } from './coding'
import type { CompositionalResult, VerbalText } from '../types/analysis'

const verbal: VerbalText = {
  available: true, has_text: true, text_share: 0.08,
  blocks: [{ bbox: [0.1, 0.7, 0.5, 0.8], quad: [[0.1, 0.7], [0.5, 0.7], [0.5, 0.8], [0.1, 0.8]], text: 'Città di Napoli', confidence: 0.99, det_score: 0.9 }],
  ideal_real: 'image_ideal_text_real', given_new: 'none', framing: 'separated', salience: 'image',
}
const comp = (v: VerbalText | null) => ({
  composition_type: 'polarized', centred_subtype: null, polarization_axes: ['ideal_real'],
  has_triptych: false, triptych_orientation: null, dominant_structure: 'ideal_real',
  reading_path: { waypoints: [], path_shape: 'linear_tb', is_linear: true },
  verbal_text: v,
} as unknown as CompositionalResult)

describe('verbal text review', () => {
  it('applies the analyst’s labels to the verbal text, leaving the blocks', () => {
    const out = applyComp(comp(verbal), { 'txt.framing': 'integrated', 'txt.salience': 'text' })
    expect(out.verbal_text).toMatchObject({ framing: 'integrated', salience: 'text', ideal_real: 'image_ideal_text_real' })
    expect(out.verbal_text!.blocks).toBe(verbal.blocks)
  })

  it('ignores text overrides when no text was found', () => {
    const none = { ...verbal, has_text: false, ideal_real: null, framing: null }
    expect(applyComp(comp(none), { 'txt.framing': 'integrated' }).verbal_text!.framing).toBeNull()
  })

  it('keeps relation fields out of the interpretation, not the composition labels', () => {
    expect(isTextless('txt.status')).toBe(true)
    expect(isTextless('txt.logic')).toBe(true)
    expect(isTextless('txt.barthes')).toBe(true)
    expect(isTextless('txt.suggested_by')).toBe(true)
    expect(isTextless('txt.framing')).toBe(false)
    expect(isTextless('mat.surface')).toBe(true)
  })

  it('codes text fields for reliability: automatic for layout, analyst-only for relations', () => {
    const runs = { compositional: { result: comp(verbal) } }
    const c = codeImage({
      runs, overrides: { 'txt.framing': 'integrated', 'txt.status': 'equal_complementary', 'txt.barthes': 'relay' },
      confirmed: { 'txt.ideal_real': true }, repEdits: null,
    })
    expect(c.auto['txt.ideal_real']).toBe('image_ideal_text_real')
    expect(c.auto['txt.framing']).toBe('separated')
    expect(c.coded['txt.framing']).toBe('integrated')
    expect(c.auto['txt.status']).toBeNull()
    expect(c.coded['txt.status']).toBe('equal_complementary')
    expect(c.coded['txt.logic']).toBeNull()
    expect(c.reviewed['txt.ideal_real']).toBe(true)
    expect(c.reviewed['txt.given_new']).toBe(false)
    expect(c.reviewed['txt.barthes']).toBe(true)
    const none = codeImage({ runs: { compositional: { result: comp(null) } }, overrides: {}, confirmed: {}, repEdits: null })
    expect(none.coded['txt.ideal_real']).toBeNull()
  })
})

describe('text Given–New options', () => {
  it('put Given on the side reading starts from', () => {
    expect(txtGivenNew(false)[0].label).toBe('Picture Given (left), text New (right)')
    expect(txtGivenNew(true)[0].label).toBe('Picture Given (right), text New (left)')
  })
})
