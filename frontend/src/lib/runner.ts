/**
 * Runs the analyses outside React: one request per (image, metafunction),
 * cancellable, retried while the backend is still loading its models.
 */
import axios from 'axios'
import { apiClient } from '../api/client'
import { settingsKey, useStore, type ImageEntry } from '../store/analysisStore'
import type { ImageMeta, Meta } from '../types/analysis'
import { fieldMeta, isTextless } from './review'
import { effective } from './effective'

export { effective }
import { METAS } from './labels'
import { t, tn } from '../i18n'
import { startEdits, type RepEdits } from './editor'

const controllers = new Map<string, AbortController>()
const ck = (id: string, meta: Meta) => `${id}:${meta}`

const ENDPOINT: Record<Meta, string> = {
  representational: '/analyse/representational',
  interactive: '/analyse/interactive',
  compositional: '/analyse/compositional',
}

function body(meta: Meta, entry: ImageEntry) {
  const s = useStore.getState().settings
  const base = { image_id: entry.meta.image_id, image_description: entry.meta.description ?? '' }
  switch (meta) {
    case 'representational': return { ...base, api_backend: 'local' }
    case 'interactive': return { ...base, api_backend: 'local', coding_orientation: s.codingOrientation }
    case 'compositional': return {
      ...base, saliency_method: s.saliencyMethod, grid_size: s.gridSize, reading_direction: s.readingDirection,
    }
  }
}

/** A readable message for a failed request. */
export function errorText(e: unknown): string {
  if (axios.isAxiosError(e)) {
    const detail = (e.response?.data as { detail?: unknown } | undefined)?.detail
    if (typeof detail === 'string') return detail
    if (e.code === 'ECONNABORTED') return t('errors.timeout')
    if (!e.response) return t('errors.noAnswer')
    return t('errors.status', { status: e.response.status })
  }
  return e instanceof Error ? e.message : String(e)
}

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms)
    signal.addEventListener('abort', () => { clearTimeout(t); reject(new DOMException('aborted', 'AbortError')) })
  })

export async function runMeta(id: string, meta: Meta): Promise<void> {
  const st = useStore.getState()
  const entry = st.images[id]
  if (!entry) return
  controllers.get(ck(id, meta))?.abort()
  const ctrl = new AbortController()
  controllers.set(ck(id, meta), ctrl)
  const key = settingsKey(meta, st.settings)
  st.setRun(id, meta, { state: 'running', error: null })
  try {
    // 503 = models still loading at startup: wait for them.
    for (let attempt = 0; ; attempt++) {
      try {
        const { data } = await apiClient.post(ENDPOINT[meta], body(meta, entry), { signal: ctrl.signal })
        useStore.getState().setRun(id, meta, { state: 'done', result: data, error: null, key })
        break
      } catch (e) {
        if (axios.isAxiosError(e) && e.response?.status === 503 && attempt < 120) {
          await sleep(1000, ctrl.signal)
          continue
        }
        throw e
      }
    }
    // The analyst's changes still apply to the new result: rewrite its text.
    // A text in another language (settings changed while it ran) is rewritten as well.
    const after = useStore.getState().images[id]
    if (after && (Object.keys(after.overrides).some((f) => fieldMeta(f) === meta) || textLanguage(after, meta) !== useStore.getState().settings.language)) await revise(id, meta)
    else useStore.getState().setRevised(id, meta, null)
  } catch (e) {
    const cancelled = axios.isCancel(e) || (e instanceof DOMException && e.name === 'AbortError')
    const prev = useStore.getState().images[id]?.runs[meta]
    useStore.getState().setRun(id, meta, cancelled
      ? { state: prev?.result ? 'done' : 'idle', error: null }
      : { state: 'error', error: errorText(e) })
  } finally {
    if (controllers.get(ck(id, meta)) === ctrl) controllers.delete(ck(id, meta))
  }
}

/** Language of the interpretation shown for a metafunction: the rewritten one if any, else the result's. */
export function textLanguage(e: ImageEntry, meta: Meta): string {
  const r = e.revised[meta]
  if (r?.state === 'done' && r.language) return r.language
  return (e.runs[meta].result as { interpretation_language?: string } | null)?.interpretation_language ?? 'en'
}

/** After a language change: rewrite the interpretations of an image that are in another language. */
export function retranslate(id: string): void {
  const e = useStore.getState().images[id]
  if (!e) return
  const lang = useStore.getState().settings.language
  for (const m of METAS) {
    if (e.runs[m].state === 'done' && e.runs[m].result && e.revised[m]?.state !== 'running' && textLanguage(e, m) !== lang) void revise(id, m)
  }
}

export function cancelMeta(id: string, meta: Meta) {
  controllers.get(ck(id, meta))?.abort()
}

export function cancelAll(id: string) {
  METAS.forEach((m) => cancelMeta(id, m))
}

/** Run every metafunction that has no result yet or whose settings changed. */
export function runMissing(id: string) {
  const st = useStore.getState()
  const e = st.images[id]
  if (!e) return
  for (const m of METAS) {
    const r = e.runs[m]
    if (r.state === 'running') continue
    if (r.state === 'idle' || (r.state === 'done' && r.key !== settingsKey(m, st.settings))) void runMeta(id, m)
  }
}

/** Analyse every image of the session, two at a time, oldest first. */
export async function analyseAll(): Promise<void> {
  const queue = [...useStore.getState().order]
  const worker = async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      const st = useStore.getState()
      const e = st.images[id]
      if (!e) continue
      await Promise.all(METAS.filter((m) => e.runs[m].state === 'idle' || e.runs[m].state === 'error'
        || (e.runs[m].state === 'done' && e.runs[m].key !== settingsKey(m, st.settings))).map((m) => runMeta(id!, m)))
    }
  }
  await Promise.all([worker(), worker()])
}

export function isStale(e: ImageEntry, meta: Meta): boolean {
  const r = e.runs[meta]
  return r.state === 'done' && r.key !== settingsKey(meta, useStore.getState().settings)
}

const reviseSeq = new Map<string, number>()

/** Rewrite one interpretation from the corrected result. */
/** Has the analyst changed something that the interpretation of this metafunction describes? */
export const hasTextChanges = (e: ImageEntry, meta: Meta) =>
  Object.keys(e.overrides).some((f) => fieldMeta(f) === meta && !isTextless(f))
  || (meta === 'representational' && e.repEdits != null)

export async function revise(id: string, meta: Meta): Promise<void> {
  const e = useStore.getState().images[id]
  const data = e && effective(e, meta)
  if (!e || !data) return
  const changed = hasTextChanges(e, meta)
  const language = useStore.getState().settings.language
  // The automatic text is in another language (the language was changed since): rewrite it too.
  const autoLanguage = (e.runs[meta].result as { interpretation_language?: string } | null)?.interpretation_language ?? 'en'
  const otherLanguage = autoLanguage !== language
  if (!changed && !otherLanguage) {
    useStore.getState().setRevised(id, meta, null)
    return
  }
  // Only the latest request for this image and metafunction may write its answer.
  const key = `${id}:${meta}`
  const seq = (reviseSeq.get(key) ?? 0) + 1
  reviseSeq.set(key, seq)
  useStore.getState().setRevised(id, meta, { state: 'running', text: e.revised[meta]?.text ?? '' })
  try {
    const { data: out } = await apiClient.post('/interpret', {
      analysis_type: meta, data, image_description: e.meta.description ?? '', language,
    })
    if (reviseSeq.get(key) === seq) useStore.getState().setRevised(id, meta, { state: 'done', text: out.interpretation, engine: out.engine, language: out.language ?? language })
  } catch {
    if (reviseSeq.get(key) === seq) useStore.getState().setRevised(id, meta, { state: 'error', text: '' })
  }
}

const editSeq = new Map<string, number>()

/**
 * Apply an edit to the representational reading, then let the backend
 * recompute structure and roles with the same rules as the automatic
 * analysis, and rewrite the interpretation.
 */
export async function editRep(id: string, edit: (e: RepEdits) => RepEdits): Promise<void> {
  const st = useStore.getState()
  const entry = st.images[id]
  const auto = entry?.runs.representational.result
  if (!entry || !auto) return
  const next = { ...edit(entry.repEdits ?? startEdits(auto)), state: 'running' as const }
  st.setRepEdits(id, next)
  const seq = (editSeq.get(id) ?? 0) + 1
  editSeq.set(id, seq)
  try {
    const { data } = await apiClient.post('/analyse/representational/reclassify', {
      participants: next.participants, vectors: next.vectors,
    })
    if (editSeq.get(id) !== seq) return
    const cur = useStore.getState().images[id]?.repEdits
    if (!cur) return
    useStore.getState().setRepEdits(id, {
      ...cur,
      state: 'done',
      participants: cur.participants.map((p, i) => ({ ...p, roles: data.roles[i] ?? p.roles })),
      structure: {
        structure_type: data.structure_type,
        narrative_subtype: data.narrative_subtype,
        conceptual_subtype: data.conceptual_subtype,
        dominant_direction: data.dominant_direction,
      },
    })
    void revise(id, 'representational')
  } catch {
    if (editSeq.get(id) === seq) {
      const cur = useStore.getState().images[id]?.repEdits
      if (cur) useStore.getState().setRepEdits(id, { ...cur, state: 'error' })
    }
  }
}

/** Back to the automatic participants and vectors. */
export function discardEdits(id: string): void {
  editSeq.set(id, (editSeq.get(id) ?? 0) + 1)
  useStore.getState().setRepEdits(id, null)
  void revise(id, 'representational')
}

/** Upload files one by one; analyse the first new image straight away. */
export async function uploadFiles(files: File[], { folder = false } = {}): Promise<string[]> {
  const errors: string[] = []
  let first: string | null = null
  // From a folder: images only, in name order; other files are skipped quietly and counted.
  const images = folder
    ? files.filter((f) => f.type.startsWith('image/')).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    : files
  if (folder && images.length < files.length) errors.push(tn('errors.skipped', files.length - images.length))
  if (folder && !images.length) return [t('errors.noImages')]
  for (const file of images) {
    if (!file.type.startsWith('image/')) {
      errors.push(t('errors.notImage', { name: file.name }))
      continue
    }
    try {
      const form = new FormData()
      form.append('file', file)
      const { data } = await apiClient.post<ImageMeta>('/upload', form)
      useStore.getState().addImage(data, URL.createObjectURL(file))
      if (!first) {
        first = data.image_id
        useStore.getState().select(first)
        runMissing(first)
      }
    } catch (e) {
      errors.push(t('errors.item', { name: file.name, error: errorText(e) }))
    }
  }
  // A folder is a batch: analyse every image in the background.
  if (folder && first) void analyseAll()
  return errors
}

/** Send keys and the interpretation engine to the backend. */
export async function pushSettings(): Promise<void> {
  const s = useStore.getState().settings
  await apiClient.post('/settings/keys', { ...s.apiKeys, engine: s.interpretationLLM, edition: s.edition, language: s.language })
}

/** A model's suggestion for the image–text relation (POST /api/text/relations). */
export interface RelationSuggestion {
  status: string
  logic: string
  barthes: string
  reason: string
  engine: string
}

/** Model engines that can suggest right now (local server running, or a cloud key set). */
export async function textEngines(): Promise<string[]> {
  return (await apiClient.get<{ engines: string[] }>('/text/engines')).data.engines
}

/** Ask the best available model for the image–text relation of an image. */
export async function suggestRelations(id: string): Promise<RelationSuggestion> {
  const e = useStore.getState().images[id]
  const comp = e?.runs.compositional.result
  const text = (comp?.verbal_text?.blocks ?? []).map((b) => b.text).join('\n')
  const { data } = await apiClient.post<RelationSuggestion>('/text/relations', {
    image_id: id, text, image_description: e?.meta.description ?? '', language: useStore.getState().settings.language,
  }, { timeout: 200_000 })
  return data
}
