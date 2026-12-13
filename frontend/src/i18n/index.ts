/**
 * t() and friends. The language is settings.language in the store; the app
 * root is keyed on it, so a change re-renders everything (see App.tsx) and
 * plain functions outside React can call t() too.
 *
 * Add a catalog: create messages/<area>.ts with defineMessages and list it in
 * CATALOGS below (the tests pick it up from there).
 */
import { useStore } from '../store/analysisStore'
import { fill, type Lang } from './core'
import { common } from './messages/common'
import { shell } from './messages/shell'
import { settings } from './messages/settings'
import { inspector } from './messages/inspector'
import { workspace } from './messages/workspace'
import { views } from './messages/views'

export const CATALOGS = { common, shell, settings, inspector, workspace, views } as const

type KeysOf<C> = C extends Record<'en', infer E> ? keyof E : never
export type MsgKey = KeysOf<(typeof CATALOGS)[keyof typeof CATALOGS]>

const TABLE = {} as Record<Lang, Record<string, string>>
for (const l of ['en', 'it', 'fr', 'es'] as Lang[]) {
  TABLE[l] = Object.assign({}, ...Object.values(CATALOGS).map((c) => c[l]))
}

export const lang = (): Lang => useStore.getState().settings.language

/** The text for a key in the current language. */
export function t(key: MsgKey, params?: Record<string, string | number>): string {
  return fill(TABLE[lang()][key] ?? TABLE.en[key] ?? key, params)
}

/** The same in English, e.g. for the original of a translated term. */
export const tEn = (key: MsgKey, params?: Record<string, string | number>) => fill(TABLE.en[key] ?? key, params)

/** Is there a text for this key? (for keys built at run time) */
export const has = (key: string) => key in TABLE.en

/** t() for a key built at run time, with a fallback when it does not exist. */
export function tk(key: string, fallback: string, params?: Record<string, string | number>): string {
  return has(key) ? t(key as MsgKey, params) : fill(fallback, params)
}

/**
 * Plural: the catalog holds "<key>.one" and "<key>.other" (and "<key>.many"
 * where the language needs it). {n} is filled with the formatted count.
 */
export function tn(key: string, n: number, params?: Record<string, string | number>): string {
  const cat = new Intl.PluralRules(lang()).select(n)
  const k = has(`${key}.${cat}`) ? `${key}.${cat}` : `${key}.other`
  return tk(k, k, { n: num(n), ...params })
}

/** A number in the current language: num(0.7234, 2) = "0,72" in Italian. */
export function num(x: number, digits?: number): string {
  return new Intl.NumberFormat(lang(), digits === undefined ? undefined : {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(x)
}

/** For components: re-render on a language change. */
export const useLang = () => useStore((s) => s.settings.language)
