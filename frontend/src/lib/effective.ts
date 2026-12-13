/** Automatic results with the analyst's review applied (pure: no network). */
import type { ImageEntry } from '../store/analysisStore'
import type { Meta, RepresentationalResult } from '../types/analysis'
import { applyComp, applyInt, applyRep } from './review'
import type { RepEdits } from './editor'

/**
 * What effective() needs from an image: its automatic results and the
 * analyst's review. Both a session image and an image of a saved project fit.
 */
export interface Reviewable {
  runs: Partial<Record<Meta, { result: unknown } | undefined>>
  overrides: ImageEntry['overrides']
  repEdits: ImageEntry['repEdits']
}

/** Automatic result with the analyst's changes applied. */
export function effective(e: Reviewable, meta: Meta) {
  const r = e.runs[meta]?.result
  if (!r) return null
  switch (meta) {
    case 'representational': return applyRep(withEdits(r as RepresentationalResult, e.repEdits), e.overrides)
    case 'interactive': return applyInt(r as never, e.overrides)
    case 'compositional': return applyComp(r as never, e.overrides)
  }
}

/** The automatic result with the analyst's participants, vectors and recomputed structure. */
export function withEdits(r: RepresentationalResult, edits: RepEdits | null): RepresentationalResult {
  if (!edits) return r
  return { ...r, ...(edits.structure ?? {}), participants: edits.participants, vectors: edits.vectors }
}
