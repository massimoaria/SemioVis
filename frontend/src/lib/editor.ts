/**
 * The analyst's edits of the representational reading: participants and
 * vectors added, removed, renamed, roles set by hand. Pure functions over a
 * copy of the automatic lists, so they can be tested and undone by
 * discarding the copy. Coordinates are normalised to [0, 1] like the
 * backend's.
 */
import type { Participant, RepresentationalResult, Vector } from '../types/analysis'
import { num, t, tEn, tn, type MsgKey } from '../i18n'
import { bookTerm, bookTermEn } from '../i18n/terms'

export interface RepEdits {
  participants: Participant[]
  vectors: Vector[]
  /** Structure recomputed by the backend from the edited lists (null until it answers). */
  structure: Pick<RepresentationalResult, 'structure_type' | 'narrative_subtype' | 'conceptual_subtype' | 'dominant_direction'> | null
  state: 'running' | 'done' | 'error'
}

export type Box = [number, number, number, number]
export type Kind = 'human' | 'animal' | 'object'

export const ROLES = ['Actor', 'Goal', 'Reacter', 'Phenomenon', 'Carrier', 'Possessive Attribute', 'Symbolic Attribute']

export function startEdits(auto: RepresentationalResult): RepEdits {
  return {
    participants: auto.participants.map((p) => ({ ...p, roles: [...(p.roles ?? [])] })),
    vectors: auto.vectors.map((v) => ({ ...v })),
    structure: null,
    state: 'done',
  }
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))

/** Order the corners and keep the box inside the image. */
export function normBox([x1, y1, x2, y2]: Box): Box {
  return [clamp(Math.min(x1, x2)), clamp(Math.min(y1, y2)), clamp(Math.max(x1, x2)), clamp(Math.max(y1, y2))]
}

export function addParticipant(e: RepEdits, box: Box, label = 'participant', kind: Kind = 'human'): RepEdits {
  const p: Participant = {
    label, confidence: 1, bbox: normBox(box),
    is_human: kind === 'human', is_animal: kind === 'animal', roles: [], added: true,
  }
  return { ...e, participants: [...e.participants, p] }
}

/** Remove a participant; vectors pointing at it lose that end, indices above shift down. */
export function removeParticipant(e: RepEdits, i: number): RepEdits {
  const shift = (k: number | null | undefined) => (k == null || k === i ? null : k > i ? k - 1 : k)
  return {
    ...e,
    participants: e.participants.filter((_, j) => j !== i),
    vectors: e.vectors.map((v) => ({ ...v, from_participant: shift(v.from_participant), to_participant: shift(v.to_participant) })),
  }
}

export function updateParticipant(e: RepEdits, i: number, patch: Partial<Participant>): RepEdits {
  return { ...e, participants: e.participants.map((p, j) => (j === i ? { ...p, ...patch } : p)) }
}

export const kindOf = (p: Participant): Kind => (p.is_human ? 'human' : p.is_animal ? 'animal' : 'object')

export function setKind(e: RepEdits, i: number, kind: Kind): RepEdits {
  return updateParticipant(e, i, { is_human: kind === 'human', is_animal: kind === 'animal' })
}

/** Roles set by hand are kept when the structure is recomputed. */
export function setRoles(e: RepEdits, i: number, roles: string[] | null): RepEdits {
  return updateParticipant(e, i, roles ? { roles, roles_by_analyst: true } : { roles_by_analyst: false })
}

/** The smallest participant box containing a point, or null. */
export function hit(participants: Participant[], x: number, y: number, skip?: number | null): number | null {
  let best: number | null = null
  let area = Infinity
  participants.forEach((p, i) => {
    const [x1, y1, x2, y2] = p.bbox
    if (i === skip || x < x1 || x > x2 || y < y1 || y > y2) return
    const a = (x2 - x1) * (y2 - y1)
    if (a < area) { best = i; area = a }
  })
  return best
}

/**
 * A vector drawn from (x1, y1) to (x2, y2): an action (arm, tool, line of
 * movement) or an eyeline. It runs from the participant under its start to
 * the one under its end. `aspect` is width / height, so the angle is the one
 * seen in the image.
 */
export function addVector(
  e: RepEdits, x1: number, y1: number, x2: number, y2: number,
  kind: 'action' | 'eyeline', aspect = 1,
): RepEdits {
  const from = hit(e.participants, x1, y1)
  const to = hit(e.participants, x2, y2, from)
  const dx = (x2 - x1) * aspect
  const dy = y2 - y1
  const angle = (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI
  const v: Vector = {
    x1: clamp(x1), y1: clamp(y1), x2: clamp(x2), y2: clamp(y2),
    angle: Math.round(angle * 100) / 100,
    strength: 1,
    direction: angle < 15 || angle > 165 ? 'horizontal' : angle > 75 && angle < 105 ? 'vertical' : 'diagonal',
    source: kind === 'eyeline' ? 'gaze' : 'limb',
    from_participant: from,
    to_participant: to,
    drawn: true,
  }
  return { ...e, vectors: [...e.vectors, v] }
}

export function removeVector(e: RepEdits, i: number): RepEdits {
  return { ...e, vectors: e.vectors.filter((_, j) => j !== i) }
}

/** A vector that realises a process: arm, eyeline, or a line joining participants. */
export const isProcess = (v: Vector) => v.source !== 'line' || v.from_participant != null || v.to_participant != null

type Say = {
  term: (code: string) => string
  n: (key: string, n: number, params?: Record<string, string | number>) => string
  t: (key: MsgKey, params?: Record<string, string | number>) => string
}
const LOCAL: Say = { term: bookTerm, n: tn, t }
const ENGLISH: Say = {
  term: bookTermEn,
  n: (key, n, params) => tEn(`${key}.${n === 1 ? 'one' : 'other'}` as MsgKey, { n, ...params }),
  t: tEn,
}

/** One-line account of the edits, in the current language (Inspector, report view). */
export function describeEdits(e: RepEdits, auto: RepresentationalResult, say: Say = LOCAL): string {
  const added = e.participants.filter((p) => p.added).length
  const removed = auto.participants.length - (e.participants.length - added)
  const drawn = e.vectors.filter((v) => v.drawn).length
  const autoVectors = auto.vectors.filter(isProcess).length
  const keptVectors = e.vectors.filter((v) => !v.drawn && isProcess(v)).length
  const roles = e.participants.filter((p) => p.roles_by_analyst).length
  const terms = {
    participant: say.term('participant'), participants: say.term('participants'),
    vector: say.term('vector'), vectors: say.term('vectors'),
  }
  const parts = [
    added && say.n('workspace.edits.added', added, terms),
    removed > 0 && say.n('workspace.edits.removed', removed),
    drawn && say.n('workspace.edits.drawn', drawn, terms),
    autoVectors - keptVectors > 0 && say.n('workspace.edits.autoRemoved', autoVectors - keptVectors, terms),
    roles && say.t('workspace.edits.roles', { n: say === LOCAL ? num(roles) : roles }),
  ].filter(Boolean)
  return parts.length ? parts.join(', ') : say.t('workspace.edits.none')
}

/** The same in English, for files (CSV/JSON exports keep English text whatever the language). */
export const describeEditsEn = (e: RepEdits, auto: RepresentationalResult) => describeEdits(e, auto, ENGLISH)
