/**
 * A project file: the session's images and every reading of them, with the
 * analyst's review, in one JSON file (.semiovis.json) to reopen later or to
 * give to a second coder. Images travel inside the file, base64-encoded.
 * API keys and the interpretation engine are never written.
 */
import { apiClient } from '../api/client'
import { useStore, type MetaRun } from '../store/analysisStore'
import type { AppSettings, ImageMeta, Meta } from '../types/analysis'
import { METAS } from './labels'
import { errorText, pushSettings } from './runner'
import { ANALYSIS_SETTINGS, PROJECT_VERSION, type Project, type SavedImage } from './projectFile'
import { settingText } from './settingsLabels'
import { hashUrl } from './coders'
import { t } from '../i18n'

export { parseProject, PROJECT_VERSION, type Project } from './projectFile'

const toDataUrl = (blob: Blob) => new Promise<string>((ok, bad) => {
  const r = new FileReader()
  r.onload = () => ok(String(r.result))
  r.onerror = () => bad(r.error)
  r.readAsDataURL(blob)
})

/** The current session as a project object (only finished results are kept). */
export async function buildProject(): Promise<Project> {
  const { images, order, settings } = useStore.getState()
  const out: SavedImage[] = []
  for (const id of order) {
    const e = images[id]
    if (!e) continue
    const blob = await (await fetch(e.url)).blob()
    const runs: SavedImage['runs'] = {}
    const revised: SavedImage['revised'] = {}
    for (const m of METAS) {
      if (e.runs[m].state === 'done' && e.runs[m].result) runs[m] = { result: e.runs[m].result, key: e.runs[m].key }
      const r = e.revised[m]
      if (r?.state === 'done') revised[m] = r.text
    }
    out.push({
      file: { name: e.meta.filename, type: blob.type || 'image/jpeg', data: await toDataUrl(blob) },
      description: e.meta.description ?? '',
      runs, overrides: e.overrides, confirmed: e.confirmed, repEdits: e.repEdits, revised,
    })
  }
  return {
    app: 'SemioVis', kind: 'project', version: PROJECT_VERSION, saved: new Date().toISOString(),
    settings: Object.fromEntries(ANALYSIS_SETTINGS.map((k) => [k, settings[k]])) as Project['settings'],
    images: out,
  }
}

/**
 * Open a project: adopt its analysis settings (so its results are current),
 * upload each image again and put its reading back. Images already in the
 * session (same bytes) are not added twice. Returns the problems met.
 */
export async function openProject(p: Project): Promise<string[]> {
  const errors: string[] = []
  const st = useStore.getState()
  const changed = ANALYSIS_SETTINGS.filter((k) => p.settings?.[k] != null && p.settings[k] !== st.settings[k])
  if (changed.length) {
    st.updateSettings(Object.fromEntries(changed.map((k) => [k, p.settings[k]])) as Partial<AppSettings>)
    await pushSettings().catch(() => undefined)
  }
  let first: string | null = null
  const inSession = new Set(await Promise.all(Object.values(useStore.getState().images).map((e) => hashUrl(e.url))))
  const skipped: string[] = []
  for (const img of p.images) {
    try {
      const h = await hashUrl(img.file.data)
      if (h && inSession.has(h)) { skipped.push(img.file.name); continue }
      if (h) inSession.add(h)
      const blob = await (await fetch(img.file.data)).blob()
      const file = new File([blob], img.file.name, { type: img.file.type })
      const form = new FormData()
      form.append('file', file)
      const { data } = await apiClient.post<ImageMeta>('/upload', form)
      const store = useStore.getState()
      store.addImage(data, URL.createObjectURL(file))
      if (img.description) store.setDescription(data.image_id, img.description)
      const runs = { ...useStore.getState().images[data.image_id].runs }
      for (const m of METAS) {
        const r = img.runs?.[m]
        if (r?.result) (runs as Record<Meta, MetaRun<unknown>>)[m] = { state: 'done', result: r.result, error: null, key: r.key }
      }
      store.restore(data.image_id, {
        runs,
        overrides: img.overrides ?? {},
        confirmed: img.confirmed ?? {},
        repEdits: img.repEdits ?? null,
        revised: Object.fromEntries(Object.entries(img.revised ?? {}).map(([m, text]) => [m, { state: 'done', text }])),
      })
      first ??= data.image_id
    } catch (e) {
      errors.push(t('errors.item', { name: img.file?.name ?? t('project.image'), error: errorText(e) }))
    }
  }
  if (first) useStore.getState().select(first)
  if (skipped.length) {
    errors.unshift(t('project.skipped', { files: skipped.join(', ') }))
  }
  if (changed.length) errors.unshift(t('project.settingsTaken', { list: changed.map((k) => settingText(k, p.settings[k])).join(', ') }))
  return errors
}
