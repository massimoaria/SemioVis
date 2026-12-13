import { describe, expect, it } from 'vitest'
import { engineNote } from './engine'

describe('engineNote', () => {
  it('names the engine that wrote the text', () => {
    expect(engineNote('local_llm', 'auto', false)).toMatch(/local model/)
    expect(engineNote('gemini', 'auto', false)).toMatch(/Google Gemini \(cloud\)/)
  })
  it('says when the chosen engine did not answer', () => {
    expect(engineNote('rules', 'anthropic', false)).toMatch(/Anthropic Claude, the chosen engine, did not answer/)
    expect(engineNote('rules', 'auto', true)).toMatch(/no local model was running/)
    expect(engineNote('rules', 'rules', false)).toMatch(/^Written from rules/)
  })
  it('falls back to the setting for older results', () => {
    expect(engineNote(undefined, 'auto', true)).toMatch(/local model/)
    expect(engineNote(undefined, 'openai', false)).toMatch(/OpenAI/)
  })
})
