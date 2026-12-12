/** The project file format (pure, no network): see project.ts. */
import type { ImageEntry, MetaRun } from '../store/analysisStore'
import type { AppSettings, Meta } from '../types/analysis'

export const PROJECT_VERSION = 1
export const ANALYSIS_SETTINGS = ['edition', 'saliencyMethod', 'gridSize', 'codingOrientation', 'readingDirection'] as const

type SavedRun = Pick<MetaRun<unknown>, 'result' | 'key'>
export interface SavedImage {
  file: { name: string; type: string; data: string }
  description: string
  runs: Partial<Record<Meta, SavedRun>>
  overrides: ImageEntry['overrides']
  confirmed: ImageEntry['confirmed']
  repEdits: ImageEntry['repEdits']
  revised: Partial<Record<Meta, string>>
}
export interface Project {
  app: 'SemioVis'
  kind: 'project'
  version: number
  saved: string
  settings: Pick<AppSettings, (typeof ANALYSIS_SETTINGS)[number]>
  images: SavedImage[]
}


export function parseProject(text: string): Project {
  let p: Project
  try { p = JSON.parse(text) } catch { throw new Error('This is not a SemioVis project file') }
  if (p?.app !== 'SemioVis' || p.kind !== 'project' || !Array.isArray(p.images)) throw new Error('This is not a SemioVis project file')
  if (p.version > PROJECT_VERSION) throw new Error('This project was saved by a newer SemioVis')
  return p
}

