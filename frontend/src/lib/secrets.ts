/**
 * API keys live in the operating system's credential store when the app runs
 * in the desktop shell (Rust commands secret_get / secret_set); in the
 * browser used for development they stay in localStorage with the settings.
 */
import { isTauri } from '../api/client'
import { useStore } from '../store/analysisStore'
import type { AppSettings } from '../types/analysis'

type Keys = AppSettings['apiKeys']
const NAMES: (keyof Keys)[] = ['anthropic', 'gemini', 'openai', 'mistral']

const invoke = <T,>(cmd: string, args: Record<string, unknown>) => window.__TAURI_INTERNALS__!.invoke<T>(cmd, args)

/** Write the keys to the credential store (empty deletes). No-op in the browser. */
export async function saveKeys(keys: Keys): Promise<void> {
  if (!isTauri) return
  await Promise.all(NAMES.map((name) => invoke('secret_set', { name, value: keys[name] ?? '' })))
}

/**
 * At startup: move keys an older version left in localStorage into the
 * credential store, then load the stored keys into the settings (in memory).
 */
export async function loadKeys(): Promise<void> {
  if (!isTauri) return
  const st = useStore.getState()
  const legacy = st.settings.apiKeys
  if (NAMES.some((n) => legacy[n])) {
    await saveKeys(legacy)
    st.updateSettings({}) // persists the settings again, now without keys
  }
  const values = await Promise.all(NAMES.map((name) => invoke<string | null>('secret_get', { name })))
  const apiKeys = Object.fromEntries(NAMES.map((n, i) => [n, values[i] ?? ''])) as Keys
  useStore.setState((s) => ({ settings: { ...s.settings, apiKeys } }))
}
