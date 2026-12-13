import { lazy, Suspense, useEffect, useState } from 'react'
import { isTauri, checkBackend, BackendStartError } from './api/client'
import { useStore } from './store/analysisStore'
import { pushSettings } from './lib/runner'
import { loadKeys } from './lib/secrets'
import { StartupScreen } from './components/shell/StartupScreen'
import { Header } from './components/shell/Header'
import { Rail } from './components/shell/Rail'
import { Workspace } from './components/workspace/Workspace'

// Secondary screens load on first use.
const ReportView = lazy(() => import('./components/views/ReportView').then((m) => ({ default: m.ReportView })))
const ModelsView = lazy(() => import('./components/views/ModelsView').then((m) => ({ default: m.ModelsView })))
const CorpusView = lazy(() => import('./components/views/CorpusView').then((m) => ({ default: m.CorpusView })))
const ReliabilityView = lazy(() => import('./components/views/ReliabilityView').then((m) => ({ default: m.ReliabilityView })))
const GuideView = lazy(() => import('./components/views/GuideView').then((m) => ({ default: m.GuideView })))
import { SettingsDialog } from './components/views/SettingsDialog'
import { HelpPanel } from './components/help/HelpPanel'
import { useHelp } from './store/helpStore'
import { currentTopic } from './lib/help'

/** F1, or ⌘? / Ctrl+?, opens the manual where the user is. */
function useHelpKey() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'F1' || ((e.metaKey || e.ctrlKey) && e.key === '?')) {
        e.preventDefault()
        const s = useStore.getState()
        useHelp.getState().show(currentTopic(s.view, s.tab, s.settingsOpen, Object.keys(s.images).length > 0))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}

/** Wait for the backend (the desktop shell starts it), then show the app. */
function useBackend() {
  const [ready, setReady] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [error, setError] = useState<BackendStartError | null>(null)

  useEffect(() => {
    let cancelled = false
    const t0 = Date.now()
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - t0) / 1000)), 1000)
    ;(async () => {
      while (!cancelled) {
        try {
          if (await checkBackend()) {
            setReady(true)
            break
          }
        } catch (e) {
          if (e instanceof BackendStartError) { setError(e); break }
        }
        await new Promise((r) => setTimeout(r, Date.now() - t0 < 15000 ? 500 : 1000))
      }
    })()
    return () => { cancelled = true; clearInterval(timer) }
  }, [])

  // The engine choice and any keys live in the UI; the backend starts without them.
  // Keys from the OS credential store first, then everything to the backend.
  useEffect(() => {
    if (ready) loadKeys().catch(() => undefined).finally(() => pushSettings().catch(() => undefined))
  }, [ready])

  return { ready, elapsed, error }
}

export default function App() {
  const { ready, elapsed, error } = useBackend()
  const view = useStore((s) => s.view)
  const lang = useStore((s) => s.settings.language)
  useHelpKey()
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  if (!ready) return <StartupScreen elapsed={isTauri ? elapsed : 0} error={error} />

  return (
    // Keyed on the language: a change re-renders every text at once.
    <div key={lang} className="h-full flex flex-col">
      <Header />
      <div className="flex flex-1 min-h-0">
        <Rail />
        {view === 'analyse' && <Workspace />}
        <Suspense fallback={null}>
          {view === 'corpus' && <CorpusView />}
          {view === 'reliability' && <ReliabilityView />}
          {view === 'report' && <ReportView />}
          {view === 'models' && <ModelsView />}
          {view === 'guide' && <GuideView />}
        </Suspense>
      </div>
      <SettingsDialog />
      <HelpPanel />
    </div>
  )
}
