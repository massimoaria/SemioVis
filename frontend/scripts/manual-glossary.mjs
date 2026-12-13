// Writes the glossary chapter of the manual (each language) from frontend/src/lib/glossaryData.ts.
import { build } from 'esbuild'
import { existsSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = await build({
  entryPoints: [path.join(here, '../src/lib/glossaryMarkdown.ts')],
  bundle: true, write: false, format: 'esm', platform: 'node',
})
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'))
// English in docs/manual, translations in docs/manual/<lang>/ (only where a translated manual exists).
for (const lang of ['en', 'it', 'fr', 'es']) {
  const dir = path.join(here, '../../docs/manual', lang === 'en' ? '' : lang)
  if (!existsSync(dir)) continue
  const target = path.join(dir, '19-glossary.md')
  writeFileSync(target, mod.glossaryMarkdown(lang))
  console.log('wrote', path.relative(process.cwd(), target))
}
