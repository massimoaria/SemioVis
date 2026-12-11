/**
 * Runs the analyses outside React: one request per (image, metafunction),
 * cancellable, retried while the backend is still loading its models.
 */
import axios from 'axios'
import { apiClient } from '../api/client'
import { settingsKey, useStore, type ImageEntry } from '../store/analysisStore'
import type { ImageMeta, Meta } from '../types/analysis'
import { applyComp, applyInt, applyRep, fieldMeta } from './review'
import { METAS } from './labels'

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
    if (e.code === 'ECONNABORTED') return 'The analysis took too long and was stopped.'
    if (!e.response) return 'The analysis engine is not answering.'
    return `The analysis engine answered with an error (${e.response.status}).`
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
    const after = useStore.getState().images[id]
    if (after && Object.keys(after.overrides).some((f) => fieldMeta(f) === meta)) await revise(id, meta)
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

export function isStale(e: ImageEntry, meta: Meta): boolean {
  const r = e.runs[meta]
  return r.state === 'done' && r.key !== settingsKey(meta, useStore.getState().settings)
}

/** Automatic result with the analyst's changes applied. */
export function effective(e: ImageEntry, meta: Meta) {
  const r = e.runs[meta].result
  if (!r) return null
  switch (meta) {
    case 'representational': return applyRep(r as never, e.overrides)
    case 'interactive': return applyInt(r as never, e.overrides)
    case 'compositional': return applyComp(r as never, e.overrides)
  }
}

/** Rewrite one interpretation from the corrected result. */
export async function revise(id: string, meta: Meta): Promise<void> {
  const e = useStore.getState().images[id]
  const data = e && effective(e, meta)
  if (!e || !data) return
  if (!Object.keys(e.overrides).some((f) => fieldMeta(f) === meta)) {
    useStore.getState().setRevised(id, meta, null)
    return
  }
  useStore.getState().setRevised(id, meta, { state: 'running', text: e.revised[meta]?.text ?? '' })
  try {
    const { data: out } = await apiClient.post('/interpret', {
      analysis_type: meta, data, image_description: e.meta.description ?? '',
    })
    useStore.getState().setRevised(id, meta, { state: 'done', text: out.interpretation })
  } catch {
    useStore.getState().setRevised(id, meta, { state: 'error', text: '' })
  }
}

/** Upload files one by one; analyse the first new image straight away. */
export async function uploadFiles(files: File[]): Promise<string[]> {
  const errors: string[] = []
  let first: string | null = null
  for (const file of files) {
    if (!file.type.startsWith('image/')) {
      errors.push(`${file.name}: not an image`)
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
      errors.push(`${file.name}: ${errorText(e)}`)
    }
  }
  return errors
}

/** Send keys and the interpretation engine to the backend. */
export async function pushSettings(): Promise<void> {
  const s = useStore.getState().settings
  await apiClient.post('/settings/keys', { ...s.apiKeys, engine: s.interpretationLLM })
}
