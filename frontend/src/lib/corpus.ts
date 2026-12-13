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
import { describeEditsEn } from './editor'
import { reviewState } from './summary'

export type Row = Record<string, string | number | null>

export const COLUMNS = [
  'filename', 'width', 'height',
  'structure_type', 'structure_subtype', 'participants', 'humans', 'process_vectors', 'roles',
  'contact', 'faces', 'demand_faces', 'social_distance', 'vertical_angle', 'power', 'horizontal_angle', 'involvement',
  'validity_score', 'coding_orientation',
  'composition_type', 'composition_subtype', 'reading_path', 'framing_disconnection', 'framing_connection',
  'colour_value', 'colour_saturation', 'colour_purity', 'colour_modulation', 'colour_differentiation', 'colour_hue',
  'colour_luminosity', 'technology', 'surface',
  'has_text', 'text_share', 'text_ideal_real', 'text_given_new', 'text_framing', 'text_salience',
  'text_status', 'text_logic', 'text_barthes', 'text_suggested_by', 'verbal_text',
  'review', 'changed_fields', 'editor_changes', 'context',
] as const

export function rowOf(e: ImageEntry): Row {
  const rep = effective(e, 'representational') as RepresentationalResult | null
  const int = effective(e, 'interactive') as InteractiveResult | null
  const comp = effective(e, 'compositional') as CompositionalResult | null
  const autoRep = e.runs.representational.result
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
    colour_value: comp?.colour_profile?.value ?? null,
    colour_saturation: comp?.colour_profile?.saturation ?? null,
    colour_purity: comp?.colour_profile?.purity ?? null,
    colour_modulation: comp?.colour_profile?.modulation ?? null,
    colour_differentiation: comp?.colour_profile?.differentiation ?? null,
    colour_hue: comp?.colour_profile?.hue ?? null,
    colour_luminosity: comp?.colour_profile?.luminosity ?? null,
    technology: comp?.materiality?.technology ?? null,
    surface: e.overrides['mat.surface'] ?? null,
    ...textColumns(e, comp),
    review: reviewState(e),
    changed_fields: Object.keys(e.overrides).join(' '),
    editor_changes: e.repEdits && autoRep ? describeEditsEn(e.repEdits, autoRep) : '',
    context: e.meta.description ?? '',
  }
}

/** Verbal text (ch. 6) and the image–text relation coded by the analyst. */
function textColumns(e: ImageEntry, comp: CompositionalResult | null): Row {
  const v = comp?.verbal_text
  const present = v?.available ? (v.has_text ? 1 : 0) : null
  return {
    has_text: present,
    text_share: v?.available ? r3(v.text_share) : null,
    text_ideal_real: v?.has_text ? v.ideal_real ?? null : null,
    text_given_new: v?.has_text ? v.given_new ?? null : null,
    text_framing: v?.has_text ? v.framing ?? null : null,
    text_salience: v?.has_text ? v.salience ?? null : null,
    text_status: e.overrides['txt.status'] ?? null,
    text_logic: e.overrides['txt.logic'] ?? null,
    text_barthes: e.overrides['txt.barthes'] ?? null,
    text_suggested_by: e.overrides['txt.suggested_by'] ?? null,
    verbal_text: v?.has_text ? v.blocks.map((b) => b.text).join(' / ') : null,
  }
}

/** RFC 4180 CSV; cells starting with = + - @ are prefixed so spreadsheets do not run them. */
export function toCsv(rows: Row[], columns: readonly string[] = COLUMNS): string {
  const cell = (v: string | number | null) => {
    if (v == null) return ''
    let s = String(v)
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  return [columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c] ?? null)).join(','))].join('\r\n') + '\r\n'
}

const r3 = (v: number) => Math.round(v * 1000) / 1000

export const PARTICIPANT_COLUMNS = [
  'filename', 'participant', 'label', 'kind', 'roles', 'confidence', 'x1', 'y1', 'x2', 'y2', 'added_by_analyst',
] as const

/** One row per participant, after the analyst's edits; boxes normalised 0–1. */
export function participantRows(entries: ImageEntry[]): Row[] {
  return entries.flatMap((e) => {
    const rep = effective(e, 'representational') as RepresentationalResult | null
    return (rep?.participants ?? []).map((p, i) => ({
      filename: e.meta.filename,
      participant: i + 1,
      label: p.label,
      kind: p.is_human ? 'human' : p.is_animal ? 'animal' : 'object',
      roles: (p.roles ?? []).join('+'),
      confidence: r3(p.confidence),
      x1: r3(p.bbox[0]), y1: r3(p.bbox[1]), x2: r3(p.bbox[2]), y2: r3(p.bbox[3]),
      added_by_analyst: p.added ? 1 : 0,
    }))
  })
}

export const ZONE_COLUMNS = [
  'filename', 'zone', 'position', 'semiotic_label', 'mean_saliency', 'visual_weight', 'information_value',
  'colour_temperature', 'tonal_contrast', 'colour_contrast', 'sharpness', 'foreground_ratio', 'objects', 'human_figure',
] as const

/** One row per zone of the semiotic grid. */
export function zoneRows(entries: ImageEntry[]): Row[] {
  return entries.flatMap((e) => {
    const comp = effective(e, 'compositional') as CompositionalResult | null
    return (comp?.zones ?? []).map((z) => ({
      filename: e.meta.filename,
      zone: z.zone_id,
      position: z.position_label,
      semiotic_label: z.semiotic_label,
      mean_saliency: r3(z.mean_saliency),
      visual_weight: r3(z.visual_weight),
      information_value: r3(z.information_value_score),
      colour_temperature: z.color_temperature,
      tonal_contrast: r3(z.tonal_contrast),
      colour_contrast: r3(z.colour_contrast),
      sharpness: r3(z.sharpness),
      foreground_ratio: r3(z.foreground_ratio),
      objects: z.object_count,
      human_figure: z.has_human_figure ? 1 : 0,
    }))
  })
}

/** The whole reading of each image (after review), for scripts; saliency maps left out. */
export function corpusJson(entries: ImageEntry[], edition: string): string {
  const strip = (r: object | null) => {
    if (!r) return null
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { saliency_map, ...rest } = r as Record<string, unknown>
    return rest
  }
  return JSON.stringify({
    app: 'SemioVis',
    edition,
    exported: new Date().toISOString(),
    images: entries.map((e) => ({
      filename: e.meta.filename,
      width: e.meta.width,
      height: e.meta.height,
      context: e.meta.description ?? '',
      review: reviewState(e),
      changed: e.overrides,
      confirmed: Object.keys(e.confirmed).filter((k) => e.confirmed[k]),
      representational: strip(effective(e, 'representational')),
      interactive: strip(effective(e, 'interactive')),
      compositional: strip(effective(e, 'compositional')),
    })),
  }, null, 2)
}
