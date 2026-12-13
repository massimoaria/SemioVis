import { useRef } from 'react'
import { FolderOpen, ImagePlus, Loader2 } from 'lucide-react'
import { FolderInput } from './FolderInput'
import { ProjectButtons } from '../views/ProjectButtons'
import { useUpload } from './useUpload'
import { t } from '../../i18n'
import { bookTerm } from '../../i18n/terms'
import { metaLabel } from '../../lib/labels'

const metas = () => [
  { tone: 'text-rep', name: metaLabel('representational'), what: t('workspace.empty.rep', {
    participants: bookTerm('participants'), vectors: bookTerm('vectors'), processes: bookTerm('processes') }) },
  { tone: 'text-int', name: metaLabel('interactive'), what: t('workspace.empty.int') },
  { tone: 'text-comp', name: metaLabel('compositional'), what: t('workspace.empty.comp', {
    info: bookTerm('information value'), salience: bookTerm('salience'), framing: bookTerm('framing'), path: bookTerm('reading path') }) },
]

export function EmptyState({ dragging }: { dragging: boolean }) {
  const input = useRef<HTMLInputElement>(null)
  const folder = useRef<HTMLInputElement>(null)
  const { upload, busy, errors } = useUpload()

  return (
    <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
      <div className={`w-full max-w-3xl rounded-2xl border-2 border-dashed p-10 flex flex-col gap-8 transition-colors ${dragging ? 'border-fg bg-ink-800' : 'border-ink-500'}`}>
        <div className="flex flex-col gap-3">
          <h1 className="font-serif text-[40px] leading-tight font-semibold">{t('workspace.empty.title')}</h1>
          <p className="text-fg-2 text-[15px] max-w-xl">
            {t('workspace.empty.lead')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metas().map((m) => (
            <div key={m.name} className="card flex flex-col gap-1.5">
              <div className={`font-semibold ${m.tone}`}>{m.name}</div>
              <div className="text-fg-3 leading-snug">{m.what}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-primary min-h-[44px] px-5" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
            {t('workspace.empty.choose')}
          </button>
          <button className="btn min-h-[44px] px-4" onClick={() => folder.current?.click()} disabled={busy}>
            <FolderOpen className="w-4 h-4" /> {t('workspace.empty.folder')}
          </button>
          <ProjectButtons save={false} />
          <span className="text-fg-3">{t('workspace.empty.formats')}</span>
        </div>
        {errors.length > 0 && <div role="alert" className="text-bad">{errors.join(' · ')}</div>}
        <FolderInput ref={folder} onFiles={(f) => upload(f, true)} />
        <input
          ref={input} type="file" accept="image/*" multiple hidden
          onChange={(e) => { upload(Array.from(e.target.files ?? [])); e.target.value = '' }}
        />
      </div>
    </div>
  )
}
