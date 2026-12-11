import axios from 'axios'

declare global {
  interface Window {
    __TAURI_INTERNALS__?: { invoke: <T>(cmd: string, args?: unknown) => Promise<T> }
  }
}

/** True inside the Tauri desktop shell. */
export const isTauri = !!window.__TAURI_INTERNALS__

/** What the Rust shell reports about the backend sidecar. */
export interface BackendInfo {
  state: 'starting' | 'ready' | 'error'
  port: number
  token: string
  error: string
  log_dir: string
}

// Browser dev mode: Vite proxies /api to the backend on port 8000.
export const apiClient = axios.create({
  baseURL: (import.meta as any).env?.VITE_API_URL ?? '/api',
  timeout: 120000,
})

/** Thrown when the backend failed to start; carries the log folder. */
export class BackendStartError extends Error {
  constructor(message: string, readonly logDir: string) {
    super(message)
  }
}

/**
 * Resolve once the backend answers. In the desktop app the Rust shell owns
 * the backend: it reports the port and the per-launch token, which every
 * request must send. Throws BackendStartError if the backend could not start.
 */
export async function checkBackend(): Promise<boolean> {
  if (isTauri) {
    const info = await window.__TAURI_INTERNALS__!.invoke<BackendInfo>('backend_info')
    if (info.state === 'error') throw new BackendStartError(info.error, info.log_dir)
    if (info.state !== 'ready') return false
    apiClient.defaults.baseURL = `http://127.0.0.1:${info.port}/api`
    if (info.token) apiClient.defaults.headers.common['X-SemioVis-Token'] = info.token
    return true
  }
  try {
    await axios.get('/health', { timeout: 2000 })
    return true
  } catch {
    return false
  }
}
