import { useEffect, useState } from 'react'
import { useStore, useCurrent } from '../../store/analysisStore'
import { retranslate, runMissing, uploadFiles } from '../../lib/runner'
import { LayersPanel } from './LayersPanel'
import { ImageStage } from './ImageStage'
import { Filmstrip } from './Filmstrip'
import { EmptyState } from './EmptyState'
import { Inspector } from '../inspector/Inspector'
import { t } from '../../i18n'

export function Workspace() {
  const entry = useCurrent()
  const settings = useStore((s) => s.settings)
  const [dragging, setDragging] = useState(false)

  // Settings that change a result re-run it for the image on screen;
  // other images are brought up to date when they are opened.
  useEffect(() => {
    if (entry) runMissing(entry.meta.image_id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry?.meta.image_id, settings.edition, settings.codingOrientation, settings.saliencyMethod, settings.gridSize, settings.readingDirection])

  // Interpretations written in another language are rewritten in the current one.
  useEffect(() => {
    if (entry) retranslate(entry.meta.image_id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry?.meta.image_id, settings.language])

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    void uploadFiles(Array.from(e.dataTransfer.files))
  }

  return (
    <div
      className="flex flex-1 min-w-0 min-h-0"
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={(e) => { if (e.currentTarget === e.target) setDragging(false) }}
      onDrop={onDrop}
    >
      {!entry ? (
        <EmptyState dragging={dragging} />
      ) : (
        <>
          <LayersPanel />
          <main className="flex-1 min-w-0 flex flex-col p-4 gap-3">
            <figure className={`relative flex-1 min-h-[360px] m-0 rounded-[14px] bg-ink-950 border overflow-hidden ${dragging ? 'border-fg' : 'border-ink-600'}`}>
              <ImageStage entry={entry} />
              {dragging && (
                <div className="absolute inset-0 flex items-center justify-center bg-ink-900/70 text-[15px] pointer-events-none">
                  {t('workspace.dropToAdd')}
                </div>
              )}
            </figure>
            <Filmstrip />
          </main>
          <Inspector entry={entry} />
        </>
      )}
    </div>
  )
}
