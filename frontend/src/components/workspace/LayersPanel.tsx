import { useStore, LAYERS, layerLabel, useCurrent } from '../../store/analysisStore'
import { t } from '../../i18n'
import { META_HEX } from '../../lib/labels'
import { HelpButton } from '../help/HelpButton'
import { gridLabel, orientationLabel, readingLabel, saliencyLabel } from '../../lib/settingsLabels'


export function LayersPanel() {
  const layers = useStore((s) => s.layers)
  const toggle = useStore((s) => s.toggleLayer)
  const opacity = useStore((s) => s.opacity)
  const setOpacity = useStore((s) => s.setOpacity)
  const settings = useStore((s) => s.settings)
  const openSettings = useStore((s) => s.setSettingsOpen)
  const setDescription = useStore((s) => s.setDescription)
  const entry = useCurrent()

  return (
    <aside aria-label={t('workspace.layers')} className="w-[220px] shrink-0 border-r border-ink-600 bg-ink-850 p-4 flex flex-col gap-4 overflow-y-auto">
      <div className="flex items-center justify-between -my-1"><div className="eyebrow">{t('workspace.layers')}</div><HelpButton topic="layers" label={t('workspace.layers')} /></div>
      <div className="flex flex-col gap-1 -mt-2">
        {LAYERS.map((l) => (
          <label key={l.id} className={`flex items-center gap-2.5 min-h-[30px] cursor-pointer ${layers[l.id] ? 'text-fg' : 'text-fg-3'}`}>
            <input
              type="checkbox" checked={layers[l.id]} onChange={() => toggle(l.id)}
              className="w-4 h-4" style={{ accentColor: META_HEX[l.meta] }}
            />
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: META_HEX[l.meta] }} aria-hidden="true" />
            {layerLabel(l.id)}
          </label>
        ))}
      </div>

      <div className="border-t border-ink-600 pt-4 flex flex-col gap-2">
        <label htmlFor="heat-opacity" className="text-fg-3">{t('workspace.heatOpacity')}</label>
        <input
          id="heat-opacity" type="range" min={0} max={100} value={Math.round(opacity * 100)}
          onChange={(e) => setOpacity(Number(e.target.value) / 100)} style={{ accentColor: '#ECECEE' }}
        />
      </div>

      <div className="border-t border-ink-600 pt-4 flex flex-col gap-2 text-fg-3">
        <div className="eyebrow">{t('workspace.analysisSettings')}</div>
        <Row k={t('workspace.row.reading')} v={readingLabel(settings.readingDirection)} />
        <Row k={t('workspace.row.coding')} v={orientationLabel(settings.codingOrientation)} />
        <Row k={t('settings.grid')} v={gridLabel(settings.gridSize)} />
        <Row k={t('settings.saliency')} v={saliencyLabel(settings.saliencyMethod)} />
        <button onClick={() => openSettings(true)} className="self-start text-fg-2 hover:text-fg underline underline-offset-2 mt-1">
          {t('workspace.change')}
        </button>
      </div>

      {entry && (
        <div className="border-t border-ink-600 pt-4 flex flex-col gap-2">
          <label htmlFor="img-desc" className="eyebrow">{t('workspace.context')}</label>
          <textarea
            id="img-desc" rows={4} className="field resize-none text-[12px]"
            placeholder={t('workspace.contextPlaceholder')}
            value={entry.meta.description ?? ''}
            onChange={(e) => setDescription(entry.meta.image_id, e.target.value)}
          />
        </div>
      )}
    </aside>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span>{k}</span>
      <span className="text-fg">{v}</span>
    </div>
  )
}
