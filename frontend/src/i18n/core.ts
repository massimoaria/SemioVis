/**
 * Interface languages. Every catalog (messages/*.ts) holds the four languages
 * side by side; defineMessages makes a missing or extra key in any language a
 * type error, so a translation can never fall behind the English source.
 *
 * Codes in data (CSV, JSON, project files, overrides) never change with the
 * language: only what is shown does.
 */
export type Lang = 'en' | 'it' | 'fr' | 'es'
export const LANGS: Lang[] = ['en', 'it', 'fr', 'es']
/** Each language named in itself, for the language menu. */
export const LANG_NAME: Record<Lang, string> = { en: 'English', it: 'Italiano', fr: 'Français', es: 'Español' }

export type Catalog<K extends string> = Record<Lang, Record<K, string>>

export function defineMessages<E extends Record<string, string>>(
  m: { en: E } & { [L in Exclude<Lang, 'en'>]: { [K in keyof E]: string } },
): Catalog<Extract<keyof E, string>> {
  return m as Catalog<Extract<keyof E, string>>
}

/** The system language if it is one of ours, else English. */
export function systemLang(): Lang {
  const nav = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : []
  for (const l of nav) {
    const c = (l ?? '').slice(0, 2).toLowerCase() as Lang
    if (LANGS.includes(c)) return c
  }
  return 'en'
}

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (LANGS as string[]).includes(v)

/** Fill "{name}" placeholders. */
export function fill(s: string, params?: Record<string, string | number>): string {
  if (!params) return s
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m))
}
