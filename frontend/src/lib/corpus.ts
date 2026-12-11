/**
 * The session's images as a table: one row per image with the reading after
 * the analyst's review, for filtering in the Corpus view and for export to
 * CSV (to analyse in R or Python). Values are the machine-readable codes
 * ("non_transactional", "given_new+ideal_real"), not display labels.
 */
import type { ImageEntry } from '../store/analysisStore'
import type { CompositionalResult, InteractiveResult, RepresentationalResult } from '../types/analysis'
import { effective } from './effective'
import { contactOf } from './review'
import { describeEdits } from './editor'
import { reviewState } from './summary'

export type Row = Record<string, string | number | null>

export const COLUMNS = [
  'filename', 'width', 'height',
  'structure_type', 'structure_subtype', 'participants', 'humans', 'process_vectors', 'roles',
  'contact', 'faces', 'demand_faces', 'social_distance', 'vertical_angle', 'power', 'horizontal_angle', 'involvement',
  'validity_score', 'coding_orientation',
  'composition_type', 'composition_subtype', 'reading_path', 'framing_disconnection', 'framing_connection',
  'review', 'changed_fields', 'editor_changes', 'context',
] as const

export function rowOf(e: ImageEntry): Row {
  const rep = effective(e, 'representational') as RepresentationalResult | null
  const int = effective(e, 'interactive') as InteractiveResult | null
  const comp = effective(e, 'compositional') as CompositionalResult | null
  const autoRep = e.runs.representational.result
  const r3 = (v: number) => Math.round(v * 1000) / 1000
  return {
    filename: e.meta.filename,
    width: e.meta.width,
    height: e.meta.height,
    structure_type: rep?.structure_type ?? null,
    structure_subtype: rep ? (rep.narrative_subtype ?? rep.conceptual_subtype ?? null) : null,
    participants: rep?.participants.length ?? null,
    humans: rep ? rep.participants.filter((p) => p.is_human).length : null,
    process_vectors: rep ? rep.vectors.filter((v) => v.source !== 'line' || v.to_participant != null).length : null,
    roles: rep ? rep.participants.filter((p) => p.roles?.length).map((p) => `${p.label}: ${p.roles!.join('+')}`).join('; ') : null,
    contact: int ? (contactOf(int.faces) ?? 'offer') : null,
    faces: int?.faces.length ?? null,
    demand_faces: int ? int.faces.filter((f) => f.gaze_type === 'demand').length : null,
    social_distance: int?.main_social_distance ?? null,
    vertical_angle: int?.vertical_angle ?? null,
    power: int?.power_relation ?? null,
    horizontal_angle: int?.horizontal_angle ?? null,
    involvement: int?.involvement ?? null,
    validity_score: int ? r3(int.modality_score) : null,
    coding_orientation: int?.coding_orientation ?? null,
    composition_type: comp?.composition_type ?? null,
    composition_subtype: comp ? (comp.composition_type === 'centred' ? comp.centred_subtype ?? null : (comp.polarization_axes ?? []).join('+') || null) : null,
    reading_path: comp?.reading_path.path_shape ?? null,
    framing_disconnection: comp ? r3(comp.framing.disconnection_score) : null,
    framing_connection: comp ? r3(comp.framing.connection_score) : null,
    review: reviewState(e),
    changed_fields: Object.keys(e.overrides).join(' '),
    editor_changes: e.repEdits && autoRep ? describeEdits(e.repEdits, autoRep) : '',
    context: e.meta.description ?? '',
  }
}

/** RFC 4180 CSV; cells starting with = + - @ are prefixed so spreadsheets do not run them. */
export function toCsv(rows: Row[]): string {
  const cell = (v: string | number | null) => {
    if (v == null) return ''
    let s = String(v)
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  return [COLUMNS.join(','), ...rows.map((r) => COLUMNS.map((c) => cell(r[c] ?? null)).join(','))].join('\r\n') + '\r\n'
}
