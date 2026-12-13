import { useRef, useState } from 'react'
import { FolderOpen, Loader2, Save } from 'lucide-react'
import { useStore } from '../../store/analysisStore'
import { buildProject, openProject, parseProject } from '../../lib/project'
import { errorText } from '../../lib/runner'

/** Save the session as a project file, or open one. */
export function ProjectButtons({ save = true }: { save?: boolean }) {
  const input = useRef<HTMLInputElement>(null)
  const count = useStore((s) => s.order.length)
  const setView = useStore((s) => s.setView)
  const [busy, setBusy] = useState<'save' | 'open' | null>(null)
  const [notes, setNotes] = useState<string[]>([])

  const doSave = async () => {
    setBusy('save'); setNotes([])
    try {
      const p = await buildProject()
      const url = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }))
      const a = document.createElement('a')
      const d = new Date()
      a.href = url
      a.download = `semiovis_project_${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.semiovis.json`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setNotes([errorText(e)])
    } finally { setBusy(null) }
  }

  const doOpen = async (file: File | undefined) => {
    if (!file) return
    setBusy('open'); setNotes([]); useStore.getState().setProjectNotes([])
    try {
      // Shown by the filmstrip: this view is left for Analyse.
      useStore.getState().setProjectNotes(await openProject(parseProject(await file.text())))
      setView('analyse')
    } catch (e) {
      setNotes([e instanceof Error ? e.message : errorText(e)])
    } finally { setBusy(null) }
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-2">
        {save && (
          <button className="btn" disabled={!count || busy != null} onClick={doSave}
            title="Images, results and your review in one file, to reopen or to give to a second coder">
            {busy === 'save' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save project
          </button>
        )}
        <button className="btn" disabled={busy != null} onClick={() => input.current?.click()}>
          {busy === 'open' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FolderOpen className="w-4 h-4" />} Open project
        </button>
      </div>
      {notes.length > 0 && <div role="status" className="text-[12px] text-fg-2">{notes.join(' · ')}</div>}
      <input ref={input} type="file" accept=".json,application/json" hidden
        onChange={(e) => { void doOpen(e.target.files?.[0]); e.target.value = '' }} />
    </div>
  )
}
