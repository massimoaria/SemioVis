import { useRef } from 'react'
import { FolderOpen, ImagePlus, Loader2 } from 'lucide-react'
import { FolderInput } from './FolderInput'
import { ProjectButtons } from '../views/ProjectButtons'
import { useUpload } from './useUpload'

const METAS = [
  { tone: 'text-rep', name: 'Representational', what: 'Who and what is shown, and what they do: participants, vectors, processes.' },
  { tone: 'text-int', name: 'Interactive', what: 'How the image addresses you: gaze, distance, angle, and how real it claims to be.' },
  { tone: 'text-comp', name: 'Compositional', what: 'How it is arranged: information value, salience, framing, reading path.' },
]

export function EmptyState({ dragging }: { dragging: boolean }) {
  const input = useRef<HTMLInputElement>(null)
  const folder = useRef<HTMLInputElement>(null)
  const { upload, busy, errors } = useUpload()

  return (
    <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
      <div className={`w-full max-w-3xl rounded-2xl border-2 border-dashed p-10 flex flex-col gap-8 transition-colors ${dragging ? 'border-fg bg-ink-800' : 'border-ink-500'}`}>
        <div className="flex flex-col gap-3">
          <h1 className="font-serif text-[40px] leading-tight font-semibold">Read an image</h1>
          <p className="text-fg-2 text-[15px] max-w-xl">
            Drop one or more images here. SemioVis reads each one with the three metafunctions of
            Kress and van Leeuwen’s visual grammar; you check every label and correct it where the
            machine got it wrong.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {METAS.map((m) => (
            <div key={m.name} className="card flex flex-col gap-1.5">
              <div className={`font-semibold ${m.tone}`}>{m.name}</div>
              <div className="text-fg-3 leading-snug">{m.what}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-primary min-h-[44px] px-5" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
            Choose images
          </button>
          <button className="btn min-h-[44px] px-4" onClick={() => folder.current?.click()} disabled={busy}>
            <FolderOpen className="w-4 h-4" /> A whole folder
          </button>
          <ProjectButtons save={false} />
          <span className="text-fg-3">JPEG, PNG, WebP, TIFF or BMP · analysed on this computer, nothing is sent online</span>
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
