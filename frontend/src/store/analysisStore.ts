import { create } from 'zustand'
import type {
  AppSettings, CompositionalResult, ImageMeta, InspectorTab, InteractiveResult, Meta,
  RepresentationalResult,
} from '../types/analysis'
import type { Confirmed, Overrides } from '../lib/review'
import type { RepEdits } from '../lib/editor'
import { isLang, systemLang } from '../i18n/core'
import { t } from '../i18n'
import { bookTerm } from '../i18n/terms'

export type RunState = 'idle' | 'running' | 'done' | 'error'

export interface MetaRun<T> {
  state: RunState
  result: T | null
  error: string | null
  /** Settings fingerprint the result was computed with (see settingsKey). */
  key: string | null
}

export interface ImageEntry {
  meta: ImageMeta
  /** Object URL of the original file: the stage shows it at full resolution. */
  url: string
  runs: {
    representational: MetaRun<RepresentationalResult>
    interactive: MetaRun<InteractiveResult>
    compositional: MetaRun<CompositionalResult>
  }
  overrides: Overrides
  confirmed: Confirmed
  /** Participants and vectors as edited by the analyst (null: automatic). */
  repEdits: RepEdits | null
  /** Interpretation rewritten after the analyst's changes, per metafunction. */
  /** Interpretation rewritten after the analyst's changes; engine: the one that wrote it. */
  /** Interpretations rewritten after the analyst's changes or in another language (language = that of the text). */
  revised: Partial<Record<Meta, { state: 'running' | 'done' | 'error'; text: string; engine?: string; language?: string }>>
}

export type View = 'analyse' | 'corpus' | 'reliability' | 'report' | 'models' | 'guide'

/** Stage tool: look around, or draw a participant box / action vector / eyeline. */
export type Tool = 'look' | 'box' | 'action' | 'eyeline'

export type LayerId =
  | 'participants' | 'vectors' | 'lines' | 'gaze' | 'vanishing'
  | 'grid' | 'path' | 'frames' | 'saliency' | 'text'

export const LAYERS: { id: LayerId; meta: Meta }[] = [
  { id: 'participants', meta: 'representational' },
  { id: 'vectors', meta: 'representational' },
  { id: 'lines', meta: 'representational' },
  { id: 'gaze', meta: 'interactive' },
  { id: 'vanishing', meta: 'interactive' },
  { id: 'grid', meta: 'compositional' },
  { id: 'path', meta: 'compositional' },
  { id: 'frames', meta: 'compositional' },
  { id: 'saliency', meta: 'compositional' },
  { id: 'text', meta: 'compositional' },
]

/** A layer's name in the current language (resolved at render, not at load). */
export function layerLabel(id: LayerId): string {
  const up = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
  switch (id) {
    case 'participants': return up(bookTerm('participants'))
    case 'vectors': return up(t('workspace.layer.vectors', { process: bookTerm('process'), vectors: bookTerm('vectors') }))
    case 'path': return up(bookTerm('reading path'))
    default: return t(`workspace.layer.${id}`)
  }
}

/**
 * The settings each metafunction depends on: a change makes its result stale.
 * The edition is in every key because the interpretation is written in its terms.
 */
export function settingsKey(meta: Meta, s: AppSettings): string {
  switch (meta) {
    case 'representational': return `local|${s.edition}`
    case 'interactive': return `${s.codingOrientation}|${s.edition}`
    case 'compositional': return `${s.saliencyMethod}|${s.gridSize}|${s.readingDirection}|${s.edition}`
  }
}

const idleRun = <T,>(): MetaRun<T> => ({ state: 'idle', result: null, error: null, key: null })

export const defaultSettings: AppSettings = {
  language: systemLang(),
  interpretationLLM: 'auto',
  edition: '3rd',
  saliencyMethod: 'spectral',
  gridSize: '3x3',
  codingOrientation: 'naturalistic',
  readingDirection: 'ltr',
  apiKeys: { anthropic: '', gemini: '', openai: '', mistral: '' },
}

const ENGINES = ['auto', 'local_llm', 'rules', 'anthropic', 'openai', 'gemini', 'mistral']

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem('semiovis_settings')
    if (raw) {
      const p = JSON.parse(raw)
      const s: AppSettings = {
        ...defaultSettings,
        ...p,
        apiKeys: { ...defaultSettings.apiKeys, ...(p.apiKeys ?? {}) },
      }
      // Older versions stored engines that no longer exist ("local" = rules).
      if (!ENGINES.includes(s.interpretationLLM)) s.interpretationLLM = p.interpretationLLM === 'local' ? 'rules' : 'auto'
      if (s.edition !== '2nd' && s.edition !== '3rd') s.edition = '3rd'
      if (!isLang(s.language)) s.language = systemLang()
      return s
    }
  } catch {
    // corrupted data: fall back to defaults
  }
  return defaultSettings
}

interface Store {
  images: Record<string, ImageEntry>
  order: string[]
  currentId: string | null
  /** Messages from opening a project, shown in the filmstrip until dismissed. */
  projectNotes: string[]
  tab: InspectorTab
  view: View
  settingsOpen: boolean
  layers: Record<LayerId, boolean>
  opacity: number
  hover: { kind: 'participant' | 'vector' | 'face' | 'zone'; index: number } | null
  tool: Tool
  settings: AppSettings

  addImage: (meta: ImageMeta, url: string) => void
  removeImage: (id: string) => void
  /** Put back a saved reading (results, review, edits) onto an uploaded image. */
  restore: (id: string, saved: Pick<ImageEntry, 'runs' | 'overrides' | 'confirmed' | 'repEdits' | 'revised'>) => void
  setDescription: (id: string, text: string) => void
  select: (id: string) => void
  setProjectNotes: (notes: string[]) => void
  setRun: <M extends Meta>(id: string, meta: M, patch: Partial<ImageEntry['runs'][M]>) => void
  setOverride: (id: string, field: string, value: string | null) => void
  confirm: (id: string, field: string) => void
  setRevised: (id: string, meta: Meta, v: ImageEntry['revised'][Meta] | null) => void
  setRepEdits: (id: string, edits: RepEdits | null) => void
  setTool: (t: Tool) => void
  setTab: (t: InspectorTab) => void
  setView: (v: View) => void
  setSettingsOpen: (v: boolean) => void
  toggleLayer: (l: LayerId) => void
  setOpacity: (v: number) => void
  setHover: (h: Store['hover']) => void
  updateSettings: (s: Partial<AppSettings>) => void
}

export const useStore = create<Store>((set) => ({
  images: {},
  order: [],
  currentId: null,
  projectNotes: [],
  tab: 'representational',
  view: 'analyse',
  settingsOpen: false,
  layers: {
    participants: true, vectors: true, lines: false, gaze: true, vanishing: false,
    grid: true, path: true, frames: false, saliency: false, text: true,
  },
  opacity: 0.6,
  hover: null,
  tool: 'look',
  settings: loadSettings(),

  addImage: (meta, url) =>
    set((s) => ({
      images: {
        ...s.images,
        [meta.image_id]: {
          meta, url, overrides: {}, confirmed: {}, revised: {}, repEdits: null,
          runs: { representational: idleRun(), interactive: idleRun(), compositional: idleRun() },
        },
      },
      order: s.order.includes(meta.image_id) ? s.order : [...s.order, meta.image_id],
      currentId: s.currentId ?? meta.image_id,
    })),

  restore: (id, saved) =>
    set((s) => (s.images[id] ? { images: { ...s.images, [id]: { ...s.images[id], ...saved } } } : {})),

  removeImage: (id) =>
    set((s) => {
      const { [id]: gone, ...images } = s.images
      if (gone) URL.revokeObjectURL(gone.url)
      const order = s.order.filter((x) => x !== id)
      const i = s.order.indexOf(id)
      const currentId = s.currentId === id ? (order[Math.min(i, order.length - 1)] ?? null) : s.currentId
      return { images, order, currentId }
    }),

  setDescription: (id, text) =>
    set((s) => {
      const e = s.images[id]
      if (!e) return s
      return { images: { ...s.images, [id]: { ...e, meta: { ...e.meta, description: text } } } }
    }),

  select: (id) => set({ currentId: id, hover: null, tool: 'look' }),
  setProjectNotes: (projectNotes) => set({ projectNotes }),

  setRun: (id, meta, patch) =>
    set((s) => {
      const e = s.images[id]
      if (!e) return s
      return {
        images: {
          ...s.images,
          [id]: { ...e, runs: { ...e.runs, [meta]: { ...e.runs[meta], ...patch } } },
        },
      }
    }),

  setOverride: (id, field, value) =>
    set((s) => {
      const e = s.images[id]
      if (!e) return s
      const overrides = { ...e.overrides }
      const confirmed = { ...e.confirmed }
      if (value === null) delete overrides[field]
      else overrides[field] = value
      delete confirmed[field]
      return { images: { ...s.images, [id]: { ...e, overrides, confirmed } } }
    }),

  confirm: (id, field) =>
    set((s) => {
      const e = s.images[id]
      if (!e) return s
      return { images: { ...s.images, [id]: { ...e, confirmed: { ...e.confirmed, [field]: true } } } }
    }),

  setRevised: (id, meta, v) =>
    set((s) => {
      const e = s.images[id]
      if (!e) return s
      const revised = { ...e.revised }
      if (v) revised[meta] = v
      else delete revised[meta]
      return { images: { ...s.images, [id]: { ...e, revised } } }
    }),

  setRepEdits: (id, repEdits) =>
    set((s) => {
      const e = s.images[id]
      if (!e) return s
      return { images: { ...s.images, [id]: { ...e, repEdits } } }
    }),

  setTool: (tool) => set({ tool }),
  setTab: (tab) => set((s) => ({ tab, view: 'analyse', tool: tab === 'representational' ? s.tool : 'look' })),
  setView: (view) => set({ view }),
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  toggleLayer: (l) => set((s) => ({ layers: { ...s.layers, [l]: !s.layers[l] } })),
  setOpacity: (opacity) => set({ opacity }),
  setHover: (hover) => set({ hover }),

  updateSettings: (patch) =>
    set((s) => {
      const settings = {
        ...s.settings,
        ...patch,
        apiKeys: { ...s.settings.apiKeys, ...(patch.apiKeys ?? {}) },
      }
      // In the desktop shell the keys go to the OS credential store (lib/secrets).
      const desktop = typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
      const stored = desktop ? { ...settings, apiKeys: defaultSettings.apiKeys } : settings
      localStorage.setItem('semiovis_settings', JSON.stringify(stored))
      return { settings }
    }),
}))

/** The current image entry, or null. */
export const useCurrent = () => useStore((s) => (s.currentId ? s.images[s.currentId] ?? null : null))
