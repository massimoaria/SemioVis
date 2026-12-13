import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useStore } from '../../store/analysisStore'
import { pushSettings } from '../../lib/runner'
import { saveKeys } from '../../lib/secrets'
import { isTauri } from '../../api/client'
import type { AppSettings, InterpretationEngine } from '../../types/analysis'
import { cite, term } from '../../lib/glossary'
import { HelpButton } from '../help/HelpButton'

const ENGINES: { value: InterpretationEngine; label: string }[] = [
  { value: 'auto', label: 'Best available (local model, then cloud, then rules)' },
  { value: 'local_llm', label: 'Local model only' },
  { value: 'rules', label: 'Rules only (fast, no model)' },
  { value: 'anthropic', label: 'Anthropic Claude (cloud, key needed)' },
  { value: 'gemini', label: 'Google Gemini (cloud, key needed)' },
  { value: 'openai', label: 'OpenAI (cloud, key needed)' },
  { value: 'mistral', label: 'Mistral (cloud, key needed)' },
]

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
      setError('The API keys could not be stored in the system keychain.')
      return
    }
    try {
      await pushSettings()
      setOpen(false)
    } catch {
      setError('Saved here, but the analysis engine did not receive the change. It will be sent again at the next start.')
    }
  }
  const set = <K extends keyof AppSettings>(k: K, v: AppSettings[K]) => setLocal({ ...local, [k]: v })

  return (
    <dialog
      ref={ref} onClose={() => setOpen(false)} aria-labelledby="settings-title"
      className="bg-ink-850 text-fg border border-ink-500 rounded-2xl p-0 w-full max-w-xl backdrop:bg-black/60"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-ink-600">
        <div className="flex items-center gap-2"><h2 id="settings-title" className="m-0 font-serif text-[20px] font-semibold">Settings</h2><HelpButton topic="settings" label="Settings" /></div>
        <button aria-label="Close" onClick={() => setOpen(false)} className="text-fg-3 hover:text-fg"><X className="w-5 h-5" /></button>
      </div>
      <div className="p-5 flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
        <section className="flex flex-col gap-3">
          <h3 className="eyebrow m-0">Analysis</h3>
          <div className="grid grid-cols-2 gap-3">
            <Select label="Edition of Reading Images" hint="Terms and page references" value={local.edition}
              onChange={(v) => set('edition', v as AppSettings['edition'])}
              options={[['3rd', '3rd edition (2021): validity, oppositional'], ['2nd', '2nd edition (2006): modality, polarized']]} />
            <Select label="Reading direction" hint={`Swaps Given and New${cite('polarized:given_new', local.edition)}`} value={local.readingDirection}
              onChange={(v) => set('readingDirection', v as AppSettings['readingDirection'])}
              options={[['ltr', 'Left → right'], ['rtl', 'Right → left (Arabic, Hebrew)']]} />
            <Select label="Coding orientation" hint={`The standard ${term('modality', local.edition)} is judged by`} value={local.codingOrientation}
              onChange={(v) => set('codingOrientation', v as AppSettings['codingOrientation'])}
              options={[['naturalistic', 'Naturalistic'], ['sensory', 'Sensory'], ['technological', 'Technological'], ['abstract', 'Abstract']]} />
            <Select label="Grid" value={local.gridSize} onChange={(v) => set('gridSize', v as AppSettings['gridSize'])}
              options={[['3x3', '3 × 3'], ['2x2', '2 × 2']]} />
            <Select label="Saliency" value={local.saliencyMethod}
              onChange={(v) => set('saliencyMethod', v as AppSettings['saliencyMethod'])}
              options={[['spectral', 'Spectral residual'], ['itti', 'Itti–Koch'], ['learned', 'Learned (UNISAL eye-tracking)']]} />
          </div>
          <p className="m-0 text-fg-3 text-[12px]">Changing these updates the open image; other images are updated when you open them.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="eyebrow m-0">Interpretation</h3>
          <Select label="Engine" value={local.interpretationLLM}
            onChange={(v) => set('interpretationLLM', v as InterpretationEngine)}
            options={ENGINES.map((e) => [e.value, e.label])} />
          <p className="m-0 text-fg-3 text-[12px]">
            Cloud engines send the extracted features and the image to the provider. Keys are kept on this
            computer{isTauri ? ', in the system keychain,' : ''} and sent only to the analysis engine running here.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {KEYS.map(({ k, label, url }) => (
              <div key={k} className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <label htmlFor={`key-${k}`} className="text-fg-2">{label}</label>
                  <a href={url} target="_blank" rel="noreferrer" className="text-[12px] text-fg-3 hover:text-fg underline">get a key</a>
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
        <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
        <button className="btn-primary" onClick={save}>Save</button>
      </div>
    </dialog>
  )
}

function Select({ label, hint, value, onChange, options }: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; options: string[][]
}) {
  const id = `sel-${label.replace(/\W/g, '')}`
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
