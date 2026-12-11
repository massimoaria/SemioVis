import { describe, expect, it } from 'vitest'
import {
  addParticipant, addVector, describeEdits, hit, removeParticipant, setRoles, startEdits,
} from './editor'
import type { RepresentationalResult } from '../types/analysis'

const person = (bbox: [number, number, number, number], label = 'person') =>
  ({ label, confidence: 0.9, bbox, is_human: true, is_animal: false, roles: [] })

const auto = {
  structure_type: 'conceptual', narrative_subtype: null, conceptual_subtype: 'symbolic',
  participants: [person([0, 0, 0.4, 1]), person([0.6, 0, 1, 1]), person([0.65, 0.1, 0.8, 0.4], 'cup')],
  vectors: [], vector_count: 0, dominant_direction: 'none', interpretation: '',
} as unknown as RepresentationalResult

describe('editor', () => {
  it('links a drawn vector to the smallest box under each end', () => {
    const e = addVector(startEdits(auto), 0.2, 0.5, 0.7, 0.2, 'action', 1.5)
    const v = e.vectors[0]
    expect([v.from_participant, v.to_participant]).toEqual([0, 2])
    expect(v.source).toBe('limb')
    expect(v.drawn).toBe(true)
  })

  it('an eyeline starting outside every box comes from nobody', () => {
    const v = addVector(startEdits(auto), 0.5, 0.5, 0.9, 0.9, 'eyeline').vectors[0]
    expect([v.from_participant, v.to_participant, v.source]).toEqual([null, 1, 'gaze'])
  })

  it('removing a participant unlinks its vectors and shifts later indices', () => {
    let e = addVector(startEdits(auto), 0.2, 0.5, 0.9, 0.9, 'action') // 0 -> 1
    e = addVector(e, 0.9, 0.9, 0.7, 0.2, 'action')                    // 1 -> 2
    e = removeParticipant(e, 0)
    expect(e.participants.map((p) => p.label)).toEqual(['person', 'cup'])
    expect(e.vectors.map((v) => [v.from_participant, v.to_participant])).toEqual([[null, 0], [0, 1]])
  })

  it('new boxes are ordered and kept inside the image', () => {
    const e = addParticipant(startEdits(auto), [0.9, 1.2, 0.5, -0.1])
    expect(e.participants[3].bbox).toEqual([0.5, 0, 0.9, 1])
    expect(e.participants[3].added).toBe(true)
  })

  it('hit ignores the start participant', () => {
    expect(hit(auto.participants, 0.7, 0.2)).toBe(2)
    expect(hit(auto.participants, 0.7, 0.2, 2)).toBe(1)
    expect(hit(auto.participants, 0.5, 0.5)).toBe(null)
  })

  it('describes the edits for the report', () => {
    let e = addParticipant(startEdits(auto), [0.1, 0.1, 0.2, 0.2])
    e = removeParticipant(e, 2)
    e = addVector(e, 0.2, 0.5, 0.7, 0.5, 'action')
    e = setRoles(e, 1, ['Goal'])
    expect(describeEdits(e, auto)).toBe('1 participant added, 1 removed, 1 vector drawn, roles set by hand for 1')
    expect(describeEdits(startEdits(auto), auto)).toBe('no change')
  })
})
