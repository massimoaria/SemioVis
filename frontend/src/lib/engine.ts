/** The note under an interpretation: which engine wrote it. */

const CLOUD: Record<string, string> = {
  anthropic: 'Anthropic Claude', openai: 'OpenAI', gemini: 'Google Gemini', mistral: 'Mistral',
}
const LOCAL = 'Written on this computer by the local model · nothing sent online.'
const RULES = 'Written from rules on this computer · nothing sent online.'

/** What the note under the text says: the engine that wrote it, and why rules if a model was chosen. */
export function engineNote(used: string | undefined, chosen: string, localReady: boolean): string {
  if (used === 'local_llm') return LOCAL
  if (used && CLOUD[used]) return `Written by ${CLOUD[used]} (cloud): the extracted features and the image were sent to the provider.`
  if (used === 'rules') {
    if (chosen === 'rules') return RULES
    if (chosen === 'auto') return 'Written from rules on this computer: no local model was running and no cloud key answered · nothing sent online.'
    const name = chosen === 'local_llm' ? 'the local model' : CLOUD[chosen] ?? chosen
    return `Written from rules on this computer: ${name}, the chosen engine, did not answer · nothing sent online.`
  }
  // Older results do not record the engine: describe the setting.
  if (chosen === 'rules') return RULES
  if (chosen === 'local_llm' || (chosen === 'auto' && localReady)) return LOCAL
  if (chosen === 'auto') return 'Written by the best engine available: the local model if installed, else a cloud model with a key, else rules.'
  return `Written by ${CLOUD[chosen] ?? chosen} (cloud): the extracted features and the image are sent to the provider.`
}
