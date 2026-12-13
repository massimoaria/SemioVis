# Translating SemioVis

The interface is in English, Italian, French and Spanish (`settings.language`).

## What changes with the language, and what never does

- Shown text changes: labels, messages, interpretations, reports, the manual.
- **Codes never change**: values in results, overrides (`rep.*`, `int.*` …),
  project files, CSV/JSON exports (column names and values). A project saved in
  Italian opens in French; corpora and reliability compare across languages.

## Frontend

- `frontend/src/i18n/core.ts`: languages, `defineMessages`.
- `frontend/src/i18n/index.ts`: `t(key, params)`, `tn(key, n)` (plurals),
  `tk(key, fallback)` (keys built at run time), `num(x, digits)` (numbers in the
  language's format), `tEn` (English).
- `frontend/src/i18n/messages/<area>.ts`: one catalog per area, the four
  languages side by side. A missing or extra key in any language is a type error.
  List new catalogs in `CATALOGS` in `index.ts`.
- `frontend/src/i18n/terms.ts`: the book's terms (`bookTerm(code, ed)`,
  `bookTermEn`), one row per term, with `@3rd` rows for the 3rd edition's
  wording. Renderings and sources: `docs/i18n/terminology.md`.

Rules:
1. Never put a book term inside a message: pass it as a parameter, e.g.
   `t('settings.readingHint', { given: term('Given', ed) })`. Terms are fixed in one place.
2. Keys: `<area>.<what>`; plurals `<key>.one` / `<key>.other` (French and
   Spanish may add `<key>.many`); placeholders `{name}`, the same in every language.
3. No text computed at module load (constants of labels): the app re-renders on
   a language change, but a constant keeps the language it was built in. Use functions.
4. Numbers shown to people go through `num()`; numbers written to files do not.
5. A translated term shows its English original in the tooltip (`title`) and in the glossary.
6. Typography: French puts a non-breaking space before `: ; ? !` and uses `’`;
   Italian and Spanish use `’` too. Spanish ordinals `3.ª`, French `3e`, Italian `3ª`.

## Backend

The language arrives with the settings (`POST /api/settings/keys`, `language`)
and with `/api/interpret` and the report requests. Rule-based texts and report
labels have one template per language; language models are asked to write in it.
