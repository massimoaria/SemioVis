import { describe, expect, it } from 'vitest'
import { applyComp, applyInt, applyRep, compStructure, contactOf, repStructure } from './review'
import type { CompositionalResult, FaceAnalysis, InteractiveResult, RepresentationalResult } from '../types/analysis'

const rep = {
  structure_type: 'narrative', narrative_subtype: 'non_transactional', conceptual_subtype: null,
  vectors: [], participants: [], vector_count: 0, dominant_direction: 'diagonal', interpretation: '',
} as RepresentationalResult

const face = (id: number, gaze: 'demand' | 'offer', h = 0.1): FaceAnalysis => ({
  face_id: id, face_bbox: [0, 0, 0.1, h], person_bbox: null, gaze_type: gaze,
  pan_angle: 0, tilt_angle: 0, roll_angle: 0, social_distance: 'social', shot_type: 'medium', emotions: {},
})

const inter = {
  faces: [face(0, 'demand', 0.3), face(1, 'offer')], vertical_angle: 'eye_level', horizontal_angle: 'frontal',
  power_relation: 'equality', involvement: 'high', modality_score: 0.5, coding_orientation: 'naturalistic',
  interpretation: '',
} as unknown as InteractiveResult

const comp = {
  composition_type: 'polarized', centred_subtype: null, polarization_axes: ['given_new'],
  has_triptych: false, triptych_orientation: null, dominant_structure: 'given_new',
  reading_path: { waypoints: [], path_shape: 'irregular', is_linear: false },
} as unknown as CompositionalResult

describe('review overrides', () => {
  it('leaves results untouched without overrides', () => {
    expect(applyRep(rep, {})).toBe(rep)
    expect(repStructure(rep)).toBe('narrative:non_transactional')
  })

  it('switches a narrative to a conceptual structure', () => {
    const r = applyRep(rep, { 'rep.structure': 'conceptual:analytical' })
    expect([r.structure_type, r.narrative_subtype, r.conceptual_subtype]).toEqual(['conceptual', null, 'analytical'])
  })

  it('changes one gaze and derives contact, power and involvement', () => {
    expect(contactOf(inter.faces)).toBe('offer') // 1 of 2 is not a majority
    const r = applyInt(inter, { 'int.face.1.gaze': 'demand', 'int.vertical': 'low', 'int.horizontal': 'oblique' })
    expect(contactOf(r.faces)).toBe('demand')
    expect([r.power_relation, r.involvement]).toEqual(['subject_power', 'low'])
    expect(r.main_social_distance).toBe('social') // from the largest face
  })

  it('sets composition structure and reading path', () => {
    const r = applyComp(comp, { 'comp.structure': 'centred:triptych', 'comp.path': 'linear_lr' })
    expect([r.composition_type, r.has_triptych, r.triptych_orientation, r.dominant_structure])
      .toEqual(['centred', true, 'horizontal', 'triptych'])
    expect(r.reading_path.is_linear).toBe(true)
    const both = applyComp(comp, { 'comp.structure': 'polarized:given_new+ideal_real' })
    expect([both.dominant_structure, compStructure(both)]).toEqual(['mixed', 'polarized:given_new+ideal_real'])
  })
})
