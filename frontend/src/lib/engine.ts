/** The note under an interpretation: which engine wrote it. */
import { t } from '../i18n'

const CLOUD: Record<string, string> = {
  anthropic: 'Anthropic Claude', openai: 'OpenAI', gemini: 'Google Gemini', mistral: 'Mistral',
}

/** What the note under the text says: the engine that wrote it, and why rules if a model was chosen. */
export function engineNote(used: string | undefined, chosen: string, localReady: boolean): string {
  if (used === 'local_llm') return t('inspector.engine.local')
  if (used && CLOUD[used]) return t('inspector.engine.cloudSent', { name: CLOUD[used] })
  if (used === 'rules') {
    if (chosen === 'rules') return t('inspector.engine.rules')
    if (chosen === 'auto') return t('inspector.engine.rulesAuto')
    const name = chosen === 'local_llm' ? t('inspector.engine.localModel') : CLOUD[chosen] ?? chosen
    return t('inspector.engine.rulesFallback', { name })
  }
  // Older results do not record the engine: describe the setting.
  if (chosen === 'rules') return t('inspector.engine.rules')
  if (chosen === 'local_llm' || (chosen === 'auto' && localReady)) return t('inspector.engine.local')
  if (chosen === 'auto') return t('inspector.engine.auto')
  return t('inspector.engine.cloudSends', { name: CLOUD[chosen] ?? chosen })
}
