/** Readable names of the analysis settings and their values, shared by Settings, Layers and messages. */
import type { AppSettings } from '../types/analysis'
import { t, tk } from '../i18n'
import { bookTerm } from '../i18n/terms'
import { cap } from './labels'

export const saliencyLabel = (v: AppSettings['saliencyMethod']) => t(`setting.saliency.${v}` as const)
/** Coding orientations are the book's terms (ch. 5). */
export const orientationLabel = (v: AppSettings['codingOrientation']) => cap(bookTerm(v))
export const readingLabel = (v: AppSettings['readingDirection']) => t(`setting.reading.${v}` as const)
export const gridLabel = (v: AppSettings['gridSize']) => (v === '3x3' ? '3 × 3' : '2 × 2')
export const editionLabel = (v: AppSettings['edition']) => t(`setting.edition.${v}` as const)

const VALUE: Record<string, (v: never) => string> = {
  edition: editionLabel, saliencyMethod: saliencyLabel, gridSize: gridLabel,
  codingOrientation: orientationLabel, readingDirection: readingLabel,
}

/** "saliency: Itti–Koch" */
export const settingText = (key: string, value: unknown) =>
  `${tk(`setting.${key}`, key)}: ${VALUE[key] ? VALUE[key](value as never) : String(value)}`
