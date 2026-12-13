import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useStore } from '../../store/analysisStore'
import { pushSettings } from '../../lib/runner'
import { saveKeys } from '../../lib/secrets'
import { isTauri } from '../../api/client'
import type { AppSettings, InterpretationEngine } from '../../types/analysis'
import { cite, term } from '../../lib/glossary'
import { HelpButton } from '../help/HelpButton'
import { gridLabel, orientationLabel, saliencyLabel } from '../../lib/settingsLabels'
import { t } from '../../i18n'
import { LANGS, LANG_NAME } from '../../i18n/core'

const ENGINES: InterpretationEngine[] = ['auto', 'local_llm', 'rules', 'anthropic', 'gemini', 'openai', 'mistral']

const KEYS: { k: keyof AppSettings['apiKeys']; label: string; url: string }[] = [
  { k: 'anthropic', label: 'Anthropic', url: 'https://platform.claude.com/settings/keys' },
  { k: 'gemini', label: 'Google Gemini', url: 'https://aistudio.google.com/apikey' },
  { k: 'openai', label: 'OpenAI', url: 'https://platform.openai.com/api-keys' },
  { k: 'mistral', label: 'Mistral', url: 'https://console.mistral.ai/api-keys' },
]

export function SettingsDialog() {
  const open = useStore((s) => s.settingsOpen)
  const setOpen = useStore((s) => s.setSettingsOpen)
  const settings = useStore((s) => s.settings)
  const update = useStore((s) => s.updateSettings)
  const [local, setLocal] = useState<AppSettings>(settings)
  const [error, setError] = useState<string | null>(null)
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) { setLocal(settings); setError(null); d.showModal() }
    if (!open && d.open) d.close()
  }, [open, settings])

  const save = async () => {
    update(local)
    try {
      await saveKeys(local.apiKeys)
    } catch {
      setError(t('settings.keychainError'))
      return
    }
    try {
      await pushSettings()
      setOpen(false)
    } catch {
      setError(t('settings.pushError'))
    }
  }
  const set = <K extends keyof AppSettings>(k: K, v: AppSettings[K]) => setLocal({ ...local, [k]: v })

  return (
    <dialog
      ref={ref} onClose={() => setOpen(false)} aria-labelledby="settings-title"
      className="bg-ink-850 text-fg border border-ink-500 rounded-2xl p-0 w-full max-w-xl backdrop:bg-black/60"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-ink-600">
        <div className="flex items-center gap-2"><h2 id="settings-title" className="m-0 font-serif text-[20px] font-semibold">{t('settings.title')}</h2><HelpButton topic="settings" label={t('settings.title')} /></div>
        <button aria-label={t('common.close')} onClick={() => setOpen(false)} className="text-fg-3 hover:text-fg"><X className="w-5 h-5" /></button>
      </div>
      <div className="p-5 flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
        <section className="flex flex-col gap-3">
          <h3 className="eyebrow m-0">{t('settings.analysis')}</h3>
          <div className="grid grid-cols-2 gap-3">
            <Select id="language" label={t('settings.language')} hint={t('settings.languageHint')} value={local.language}
              onChange={(v) => set('language', v as AppSettings['language'])}
              options={LANGS.map((l) => [l, LANG_NAME[l]])} />
            <Select id="edition" label={t('settings.edition')} hint={t('settings.editionHint')} value={local.edition}
              onChange={(v) => set('edition', v as AppSettings['edition'])}
              options={[
                ['3rd', t('settings.edition.3rd', { a: term('modality', '3rd'), b: term('polarized', '3rd') })],
                ['2nd', t('settings.edition.2nd', { a: term('modality', '2nd'), b: term('polarized', '2nd') })],
              ]} />
            <Select id="reading" label={t('settings.reading')} value={local.readingDirection}
              hint={t('settings.readingHint', { given: term('Given', local.edition), new: term('New', local.edition), cite: cite('polarized:given_new', local.edition) })}
              onChange={(v) => set('readingDirection', v as AppSettings['readingDirection'])}
              options={[['ltr', t('setting.reading.ltr')], ['rtl', t('settings.reading.rtlLong')]]} />
            <Select id="orientation" label={t('settings.orientation')} hint={t('settings.orientationHint', { modality: term('modality', local.edition) })} value={local.codingOrientation}
              onChange={(v) => set('codingOrientation', v as AppSettings['codingOrientation'])}
              options={(['naturalistic', 'sensory', 'technological', 'abstract'] as const).map((o) => [o, orientationLabel(o)])} />
            <Select id="grid" label={t('settings.grid')} value={local.gridSize} onChange={(v) => set('gridSize', v as AppSettings['gridSize'])}
              options={(['3x3', '2x2'] as const).map((g) => [g, gridLabel(g)])} />
            <Select id="saliency" label={t('settings.saliency')} value={local.saliencyMethod}
              onChange={(v) => set('saliencyMethod', v as AppSettings['saliencyMethod'])}
              options={[['spectral', saliencyLabel('spectral')], ['itti', saliencyLabel('itti')], ['learned', t('settings.saliency.learnedLong')]]} />
          </div>
          <p className="m-0 text-fg-3 text-[12px]">{t('settings.updatesNote')}</p>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="eyebrow m-0">{t('settings.interpretation')}</h3>
          <Select id="engine" label={t('settings.engine')} value={local.interpretationLLM}
            onChange={(v) => set('interpretationLLM', v as InterpretationEngine)}
            options={ENGINES.map((e) => [e, t(`settings.engine.${e}` as const)])} />
          <p className="m-0 text-fg-3 text-[12px]">{t(isTauri ? 'settings.cloudNoteDesktop' : 'settings.cloudNote')}</p>
          <div className="grid grid-cols-2 gap-3">
            {KEYS.map(({ k, label, url }) => (
              <div key={k} className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <label htmlFor={`key-${k}`} className="text-fg-2">{label}</label>
                  <a href={url} target="_blank" rel="noreferrer" className="text-[12px] text-fg-3 hover:text-fg underline">{t('settings.getKey')}</a>
                </div>
                <input id={`key-${k}`} type="password" autoComplete="off" className="field" value={local.apiKeys[k]}
                  onChange={(e) => setLocal({ ...local, apiKeys: { ...local.apiKeys, [k]: e.target.value } })} />
              </div>
            ))}
          </div>
        </section>
        {error && <p role="alert" className="m-0 text-bad">{error}</p>}
      </div>
      <div className="flex justify-end gap-2 px-5 py-4 border-t border-ink-600">
        <button className="btn" onClick={() => setOpen(false)}>{t('common.cancel')}</button>
        <button className="btn-primary" onClick={save}>{t('common.save')}</button>
      </div>
    </dialog>
  )
}

function Select({ id: name, label, hint, value, onChange, options }: {
  id: string; label: string; hint?: string; value: string; onChange: (v: string) => void; options: string[][]
}) {
  const id = `sel-${name}`
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-fg-2">{label}</label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      {hint && <span className="text-[11px] text-fg-3">{hint}</span>}
    </div>
  )
}
