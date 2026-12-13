/** Readable names of the analysis settings and their values, shared by Settings, Layers and messages. */
import type { AppSettings } from '../types/analysis'

export const SETTING_NAME: Record<string, string> = {
  edition: 'edition', saliencyMethod: 'saliency', gridSize: 'grid',
  codingOrientation: 'coding orientation', readingDirection: 'reading direction',
}

export const SALIENCY_LABEL: Record<AppSettings['saliencyMethod'], string> = {
  spectral: 'Spectral residual', itti: 'Itti–Koch', learned: 'Learned (UNISAL)',
}
export const ORIENTATION_LABEL: Record<AppSettings['codingOrientation'], string> = {
  naturalistic: 'Naturalistic', sensory: 'Sensory', technological: 'Technological', abstract: 'Abstract',
}
export const READING_LABEL: Record<AppSettings['readingDirection'], string> = { ltr: 'Left → right', rtl: 'Right → left' }
export const GRID_LABEL: Record<AppSettings['gridSize'], string> = { '3x3': '3 × 3', '2x2': '2 × 2' }
export const EDITION_LABEL: Record<AppSettings['edition'], string> = { '3rd': '3rd edition', '2nd': '2nd edition' }

const VALUES: Record<string, Record<string, string>> = {
  edition: EDITION_LABEL, saliencyMethod: SALIENCY_LABEL, gridSize: GRID_LABEL,
  codingOrientation: ORIENTATION_LABEL, readingDirection: READING_LABEL,
}

/** "saliency: Itti–Koch" */
export const settingText = (key: string, value: unknown) =>
  `${SETTING_NAME[key] ?? key}: ${VALUES[key]?.[String(value)] ?? String(value)}`
