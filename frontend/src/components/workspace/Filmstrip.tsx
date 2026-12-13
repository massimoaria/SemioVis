import { useRef } from 'react'
import { Plus, X, Loader2, AlertCircle, FolderPlus } from 'lucide-react'
import { FolderInput } from './FolderInput'
import { useStore } from '../../store/analysisStore'
import { cancelAll, runMissing } from '../../lib/runner'
import { METAS } from '../../lib/labels'
import { useUpload } from './useUpload'
import { t } from '../../i18n'

export function Filmstrip() {
  const order = useStore((s) => s.order)
  const images = useStore((s) => s.images)
  const currentId = useStore((s) => s.currentId)
  const select = useStore((s) => s.select)
  const remove = useStore((s) => s.removeImage)
  const input = useRef<HTMLInputElement>(null)
  const folder = useRef<HTMLInputElement>(null)
  const { upload, busy, errors, clearErrors } = useUpload()
  const notes = useStore((s) => s.projectNotes)
  const setNotes = useStore((s) => s.setProjectNotes)

  return (
    <div aria-label={t('workspace.film.label')} className="flex gap-2.5 overflow-x-auto pb-1 shrink-0">
      {order.map((id) => {
        const e = images[id]
        const running = METAS.some((m) => e.runs[m].state === 'running')
        const failed = METAS.some((m) => e.runs[m].state === 'error')
        const active = id === currentId
        return (
          <div key={id} className="relative group shrink-0">
            <button
              aria-label={t('workspace.film.open', { name: e.meta.filename })} aria-current={active}
              onClick={() => { select(id); runMissing(id) }}
              className={`block w-24 h-16 rounded-lg overflow-hidden border-2 ${active ? 'border-fg' : 'border-transparent hover:border-ink-500'}`}
            >
              <img src={`data:image/jpeg;base64,${e.meta.thumbnail_base64}`} alt="" className="w-full h-full object-cover" />
            </button>
            {(running || failed) && (
              <span className="absolute bottom-1 left-1 rounded bg-ink-900/85 p-0.5">
                {running ? <Loader2 className="w-3.5 h-3.5 animate-spin text-fg-2" aria-label={t('workspace.film.analysing')} />
                  : <AlertCircle className="w-3.5 h-3.5 text-bad" aria-label={t('workspace.film.failed')} />}
              </span>
            )}
            <button
              aria-label={t('workspace.film.remove', { name: e.meta.filename })}
              onClick={() => { cancelAll(id); remove(id) }}
              className="absolute -top-1.5 -right-1.5 hidden group-hover:flex group-focus-within:flex w-5 h-5 items-center justify-center rounded-full bg-ink-700 border border-ink-500 text-fg-2 hover:text-fg"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )
      })}
      <button
        aria-label={t('workspace.film.add')} onClick={() => input.current?.click()} disabled={busy}
        className="shrink-0 w-24 h-16 rounded-lg border border-dashed border-ink-500 text-fg-3 hover:text-fg hover:border-fg-3 flex items-center justify-center"
      >
        {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
      </button>
      <button
        aria-label={t('workspace.film.addFolder')} title={t('workspace.film.addFolder')} onClick={() => folder.current?.click()} disabled={busy}
        className="shrink-0 w-12 h-16 rounded-lg border border-dashed border-ink-500 text-fg-3 hover:text-fg hover:border-fg-3 flex items-center justify-center"
      >
        <FolderPlus className="w-5 h-5" />
      </button>
      <FolderInput ref={folder} onFiles={(f) => upload(f, true)} />
      {notes.length > 0 && (
        <div role="status" className="shrink-0 self-center max-w-sm text-[12px] text-fg-2 flex items-start gap-1.5">
          <span>{notes.join(' · ')}</span>
          <button aria-label={t('common.dismiss')} onClick={() => setNotes([])} className="text-fg-3 hover:text-fg"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}
      {errors.length > 0 && (
        <div role="alert" className="shrink-0 self-center max-w-xs text-[12px] text-bad flex items-start gap-1.5">
          <span>{errors.join(' · ')}</span>
          <button aria-label={t('common.dismiss')} onClick={clearErrors} className="text-fg-3 hover:text-fg"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}
      <input
        ref={input} type="file" accept="image/*" multiple hidden
        onChange={(ev) => { upload(Array.from(ev.target.files ?? [])); ev.target.value = '' }}
      />
    </div>
  )
}
