// Writes docs/manual/19-glossary.md from frontend/src/lib/glossaryData.ts.
import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = await build({
  entryPoints: [path.join(here, '../src/lib/glossaryMarkdown.ts')],
  bundle: true, write: false, format: 'esm', platform: 'node',
})
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'))
const target = path.join(here, '../../docs/manual/19-glossary.md')
writeFileSync(target, mod.glossaryMarkdown())
console.log('wrote', path.relative(process.cwd(), target))
