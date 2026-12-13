import { useEffect, useMemo, useRef, useState } from 'react'
import { Download, FilePlus2, Loader2, X } from 'lucide-react'
import { useStore } from '../../store/analysisStore'
import { useReliability } from '../../store/reliabilityStore'
import { codeImage, type FieldDef } from '../../lib/coding'
import {
  analyse, buildUnits, CODING_COLUMNS, codingRows, coderFromProject, hashUrl, pairTable, RESULT_COLUMNS, resultRows,
  settingsConflicts, type Coder, type FieldResult,
} from '../../lib/coders'
import { alphaReading, kappaReading } from '../../lib/reliability'
import { ANALYSIS_SETTINGS, parseProject } from '../../lib/projectFile'
import { toCsv } from '../../lib/corpus'
import { useBook } from '../../lib/glossary'
import { cap, human } from '../../lib/labels'
import { HelpButton } from '../help/HelpButton'

const TONE: Record<FieldDef['meta'], string> = {
  representational: 'text-rep', interactive: 'text-int', compositional: 'text-comp', materiality: 'text-comp', text: 'text-comp',
}
const num = (v: number | null, d = 3) => (v == null ? 'n/d' : v.toFixed(d))
const pct = (v: number | null) => (v == null ? 'n/d' : `${Math.round(v * 100)}%`)

function download(text: string, kind: string, ext: 'csv' | 'json') {
  const url = URL.createObjectURL(new Blob([text], { type: ext === 'csv' ? 'text/csv;charset=utf-8' : 'application/json' }))
  const a = document.createElement('a')
  const d = new Date()
  a.href = url
  a.download = `semiovis_${kind}_${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.${ext}`
  a.click()
  URL.revokeObjectURL(url)
}

/** Agreement between the app and the analysts, and between analysts (Cohen's kappa, Krippendorff's alpha). */
export function ReliabilityView() {
  const images = useStore((s) => s.images)
  const order = useStore((s) => s.order)
  const settings = useStore((s) => s.settings)
  const select = useStore((s) => s.select)
  const setView = useStore((s) => s.setView)
  const rel = useReliability()
  const { t } = useBook()
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [notes, setNotes] = useState<string[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [pair, setPair] = useState(0)

  // Hash the session images once, to match them with the images of project files.
  useEffect(() => {
    for (const id of order) {
      const e = images[id]
      if (e && !(id in rel.hashes)) {
        rel.setHash(id, null)
        hashUrl(e.url).then((h) => useReliability.getState().setHash(id, h))
      }
    }
  }, [order, images, rel])

  const sessionImages = useMemo(() => order.map((id) => images[id]).filter(Boolean).map((e) => ({
    key: rel.hashes[e.meta.image_id] ?? null,
    filename: e.meta.filename,
    src: e.url,
    imageId: e.meta.image_id,
    coding: codeImage(e),
  })), [order, images, rel.hashes])

  const sessionSettings = useMemo(
    () => Object.fromEntries(ANALYSIS_SETTINGS.map((k) => [k, settings[k]])) as Record<string, unknown>,
    [settings],
  )
  // The app's automatic labels come from the session, or from the first file when the session is empty.
  const appSource = sessionImages.length ? sessionImages : rel.files[0]?.images ?? []
  const coders: Coder[] = useMemo(() => {
    const out: Coder[] = []
    if (rel.useApp && appSource.length) {
      out.push({ id: 'app', name: 'SemioVis (automatic)', kind: 'app', images: appSource })
    }
    if (rel.useSession && sessionImages.length) {
      out.push({ id: 'session', name: rel.sessionName || 'This session', kind: 'session', images: sessionImages, settings: sessionSettings })
    }
    return [...out, ...rel.files]
  }, [sessionImages, appSource, rel.files, rel.useApp, rel.useSession, rel.sessionName, sessionSettings])

  const units = useMemo(() => buildUnits(coders), [coders])
  const results = useMemo(
    () => (coders.length >= 2 ? analyse(units, coders, rel.includeUnreviewed) : []),
    [units, coders, rel.includeUnreviewed],
  )
  const conflicts = settingsConflicts(coders)
  const unmatched = units.filter((u) => u.byCoder.filter(Boolean).length < 2).length
  const humans = coders.filter((c) => c.kind !== 'app').length

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy(true); setNotes([])
    const errs: string[] = []
    for (const f of [...files]) {
      try {
        const name = f.name.replace(/\.semiovis\.json$|\.json$/i, '')
        const id = `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
        rel.addFile(await coderFromProject(parseProject(await f.text()), id, name))
      } catch (e) {
        errs.push(`${f.name}: ${e instanceof Error ? e.message : String(e)}`)
      }
    }
    setNotes(errs); setBusy(false)
    if (input.current) input.current.value = ''
  }

  const codeLabel = (v: string | null) => {
    if (v == null) return '—'
    const [a, b] = v.split(':')
    if (b == null) return cap(t(human(v)))
    return `${cap(t(cap(a)))} · ${b.split('+').map((x) => t(human(x))).join(' + ')}`
  }

  const detail = results.find((r) => r.field.id === open) ?? null

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1200px] mx-auto px-8 py-8 flex flex-col gap-5">
        <div>
          <div className="flex items-center gap-2"><h1 className="m-0 font-serif text-[34px] font-semibold">Reliability</h1><HelpButton topic="reliability" label="Reliability" /></div>
          <p className="m-0 mt-1 text-fg-2 max-w-[780px]">
            How far coders agree on the same images: SemioVis against an analyst, or two or more analysts.
            Save the session as a project, let a second analyst review it, then add their project file here.
          </p>
        </div>

        <section className="card flex flex-col gap-3" aria-label="Coders">
          <h2 className="m-0 text-[14px] font-semibold">Coders</h2>
          <div className="flex flex-col gap-2 text-[13px]">
            {appSource.length > 0 && (
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={rel.useApp} onChange={(e) => rel.set({ useApp: e.target.checked })} />
                <span>SemioVis, automatic labels</span>
                <span className="text-fg-3 text-[12px]">
                  {appSource.length} image{appSource.length === 1 ? '' : 's'}{sessionImages.length ? '' : ` · from ${rel.files[0]?.name}`}
                </span>
              </label>
            )}
            {sessionImages.length > 0 && (
              <div className="flex items-center gap-2">
                <input type="checkbox" aria-label="Include this session" checked={rel.useSession}
                  onChange={(e) => rel.set({ useSession: e.target.checked })} />
                <input className="field w-[260px] flex-none" aria-label="Name of this session's coder" value={rel.sessionName}
                  onChange={(e) => rel.set({ sessionName: e.target.value })} />
                <span className="text-fg-3 text-[12px]">this session · {sessionImages.length} image{sessionImages.length === 1 ? '' : 's'}</span>
              </div>
            )}
            {rel.files.map((c) => (
              <div key={c.id} className="flex items-center gap-2">
                <span className="w-[13px]" />
                <input className="field w-[260px] flex-none" aria-label="Coder name" value={c.name}
                  onChange={(e) => rel.renameFile(c.id, e.target.value)} />
                <span className="text-fg-3 text-[12px]">project file · {c.images.length} image{c.images.length === 1 ? '' : 's'}</span>
                <button className="text-fg-3 hover:text-fg" aria-label={`Remove ${c.name}`} onClick={() => rel.removeFile(c.id)}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button className="btn" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <FilePlus2 className="w-4 h-4" />} Add a coder's project file
            </button>
            <input ref={input} type="file" accept=".json,application/json" multiple className="hidden"
              onChange={(e) => addFiles(e.target.files)} />
            <span className="text-[12px] text-fg-3">Project files are read for comparison only: they are not added to the session.</span>
          </div>
          <label className="flex items-center gap-2 text-[13px]">
            <input type="checkbox" checked={rel.includeUnreviewed} onChange={(e) => rel.set({ includeUnreviewed: e.target.checked })} />
            Also count labels the analyst did not review
          </label>
          <p className="m-0 text-[12px] text-fg-3 max-w-[820px]">
            {rel.includeUnreviewed
              ? 'An untouched field counts as the analyst accepting the automatic label: agreement with SemioVis is then higher than what was actually checked.'
              : 'Only labels the analyst confirmed or changed are counted (an untouched field is not a judgement). Agreement between analysts uses the images both reviewed.'}
          </p>
          {notes.map((n) => <p key={n} className="m-0 text-[12px] text-red-400">{n}</p>)}
          {conflicts.length > 0 && (
            <p className="m-0 text-[12px] text-amber-400">
              The coders used different analysis settings ({conflicts.join(', ')}): their automatic labels may differ for that reason.
            </p>
          )}
          {coders.length >= 2 && unmatched > 0 && (
            <p className="m-0 text-[12px] text-fg-3">
              {unmatched} image{unmatched === 1 ? ' was' : 's were'} coded by one coder only and {unmatched === 1 ? 'is' : 'are'} left out.
            </p>
          )}
        </section>

        {coders.length < 2 && (
          <p className="text-fg-3 m-0">
            {humans === 0 && !sessionImages.length
              ? 'Add images in Analyse, or add two project files, to compare coders.'
              : 'Two coders are needed: keep SemioVis and this session, or add a project file.'}
          </p>
        )}

        {results.length > 0 && (
          <>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="m-0 text-[16px] font-semibold">Agreement by field</h2>
              <div className="flex gap-2">
                <button className="btn" title={`One row per field, ${RESULT_COLUMNS.length} columns`}
                  onClick={() => download(toCsv(resultRows(results, coders), RESULT_COLUMNS), 'reliability', 'csv')}>
                  <Download className="w-4 h-4" /> Results CSV
                </button>
                <button className="btn" title="One row per image, field and coder: to recompute the statistics in R or Python"
                  onClick={() => download(toCsv(codingRows(results, units, coders), CODING_COLUMNS), 'codings', 'csv')}>
                  <Download className="w-4 h-4" /> Codings CSV
                </button>
                <button className="btn"
                  onClick={() => download(JSON.stringify({
                    app: 'SemioVis', kind: 'reliability', include_unreviewed: rel.includeUnreviewed,
                    coders: coders.map((c) => ({ name: c.name, kind: c.kind, images: c.images.length })),
                    results: resultRows(results, coders),
                    codings: codingRows(results, units, coders),
                  }, null, 2), 'reliability', 'json')}>
                  <Download className="w-4 h-4" /> JSON
                </button>
              </div>
            </div>
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="text-left text-fg-3 text-[12px] border-b border-ink-600">
                  <th className="py-2 pr-3 font-medium">Field</th>
                  <th className="py-2 pr-3 font-medium">Images</th>
                  <th className="py-2 pr-3 font-medium">Agreement</th>
                  <th className="py-2 pr-3 font-medium">Krippendorff's α (95% CI)</th>
                  <th className="py-2 pr-3 font-medium">Cohen's κ{coders.length > 2 ? ' (mean of pairs)' : ''}</th>
                  <th className="py-2 font-medium">Reading of α</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.field.id} aria-expanded={open === r.field.id}
                    className={`border-b border-ink-700 hover:bg-ink-850 cursor-pointer ${open === r.field.id ? 'bg-ink-850' : ''}`}
                    onClick={() => { setOpen(open === r.field.id ? null : r.field.id); setPair(0) }}>
                    <td className="py-2 pr-3">
                      <span className={TONE[r.field.meta]}>{r.field.label}</span>
                      {r.field.level === 'ordinal' && <span className="text-fg-3 text-[11px]"> · ordinal</span>}
                    </td>
                    <td className="py-2 pr-3">{r.units}{r.gaze ? ' faces' : ''}</td>
                    <td className="py-2 pr-3">{pct(r.agreement)}</td>
                    <td className="py-2 pr-3">
                      {num(r.alpha)}{r.ci && <span className="text-fg-3"> ({num(r.ci[0], 2)} to {num(r.ci[1], 2)})</span>}
                    </td>
                    <td className="py-2 pr-3">{num(r.kappaMean)}</td>
                    <td className="py-2 text-fg-2">{r.units ? alphaReading(r.alpha) : 'No image coded by two coders'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {detail && (
              <FieldDetail r={detail} coders={coders} units={units} pair={pair} setPair={setPair}
                codeLabel={codeLabel} onClose={() => setOpen(null)}
                openImage={(id) => { select(id); setView('analyse') }} />
            )}
            <p className="m-0 text-[12px] text-fg-3 max-w-[860px]">
              Kress &amp; van Leeuwen give no reliability figures: these are added for empirical work. α handles any
              number of coders and missing labels; the interval resamples images (1,000 times). The readings are
              conventions, not rules: α ≥ 0.800 reliable and 0.667–0.800 for tentative conclusions (Krippendorff);
              κ bands after Landis &amp; Koch (1977). Ordinal fields use ordinal α and quadratic-weighted κ. When nearly
              every image gets the same label, α and κ can be low even with high agreement: one disagreement weighs a
              lot against so little variation. n/d: not defined (fewer than two coded images, or a single label used
              by everyone).
            </p>
          </>
        )}
      </div>
    </div>
  )
}

function FieldDetail({ r, coders, units, pair, setPair, codeLabel, onClose, openImage }: {
  r: FieldResult
  coders: Coder[]
  units: ReturnType<typeof buildUnits>
  pair: number
  setPair: (i: number) => void
  codeLabel: (v: string | null) => string
  onClose: () => void
  openImage: (imageId: string) => void
}) {
  const p = r.pairs[pair] ?? r.pairs[0]
  const table = p ? pairTable(r, p.a, p.b) : []
  // Only the categories either coder used.
  const idx = r.categories.map((_, i) => i).filter((i) => table[i]?.some((x) => x > 0) || table.some((row) => row[i] > 0))
  const cats = idx.map((i) => r.categories[i])
  const MAX = 60

  return (
    <section className="card flex flex-col gap-4" aria-label={`${r.field.label}: details`}>
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[14px] font-semibold">{r.field.label}</h2>
        <button className="text-fg-3 hover:text-fg" aria-label="Close the details" onClick={onClose}><X className="w-4 h-4" /></button>
      </div>

      <table className="border-collapse text-[13px] w-fit">
        <thead>
          <tr className="text-left text-fg-3 text-[12px] border-b border-ink-600">
            <th className="py-1.5 pr-4 font-medium">Pair of coders</th>
            <th className="py-1.5 pr-4 font-medium">Images</th>
            <th className="py-1.5 pr-4 font-medium">Agreement</th>
            <th className="py-1.5 pr-4 font-medium">κ{r.field.level === 'ordinal' ? ' (weighted)' : ''}</th>
            <th className="py-1.5 font-medium">Reading of κ</th>
          </tr>
        </thead>
        <tbody>
          {r.pairs.map((x, i) => (
            <tr key={`${x.a}-${x.b}`} onClick={() => setPair(i)}
              className={`border-b border-ink-700 cursor-pointer hover:bg-ink-850 ${i === pair ? 'font-semibold' : ''}`}>
              <td className="py-1.5 pr-4">{coders[x.a].name} ~ {coders[x.b].name}</td>
              <td className="py-1.5 pr-4">{x.n}</td>
              <td className="py-1.5 pr-4">{pct(x.agreement)}</td>
              <td className="py-1.5 pr-4">{num(x.kappa)}</td>
              <td className="py-1.5 text-fg-2">{x.n ? kappaReading(x.kappa) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {p && cats.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <h3 className="m-0 text-[13px] font-semibold">
            Cross-tabulation: {coders[p.a].name} (rows) × {coders[p.b].name} (columns)
          </h3>
          <div className="overflow-x-auto">
            <table className="border-collapse text-[12px]">
              <thead>
                <tr>
                  <th />
                  {cats.map((c) => <th key={c} className="px-2 py-1 font-medium text-fg-3 text-left max-w-[120px]">{codeLabel(c)}</th>)}
                </tr>
              </thead>
              <tbody>
                {idx.map((i, ri) => (
                  <tr key={i} className="border-t border-ink-700">
                    <th className="px-2 py-1 font-medium text-fg-3 text-left">{codeLabel(cats[ri])}</th>
                    {idx.map((j) => (
                      <td key={j} className={`px-2 py-1 text-right ${i === j ? 'font-semibold' : table[i][j] ? 'text-amber-400' : 'text-fg-3'}`}>
                        {table[i][j]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <h3 className="m-0 text-[13px] font-semibold">
          Disagreements: {r.disagreements.length}{r.disagreements.length > MAX ? ` (first ${MAX} shown)` : ''}
        </h3>
        {r.disagreements.length === 0 && <p className="m-0 text-[12px] text-fg-3">The coders agree on every image they both coded.</p>}
        <ul className="m-0 p-0 list-none flex flex-col gap-1">
          {r.disagreements.slice(0, MAX).map((row) => {
            const g = r.gaze?.[row]
            const u = units[g ? g.unit : row]
            return (
              <li key={row}>
                <button disabled={!u.imageId} onClick={() => u.imageId && openImage(u.imageId)}
                  className="w-full flex items-center gap-3 text-left text-[13px] py-1 px-1 rounded hover:bg-ink-850 disabled:hover:bg-transparent"
                  title={u.imageId ? 'Open in Analyse' : 'Not in this session'}>
                  <img src={u.src} alt="" className="w-12 h-9 object-cover rounded border border-ink-600" />
                  <span className="w-[180px] truncate">{u.filename}{g ? ` · face ${g.face + 1}` : ''}</span>
                  <span className="flex flex-wrap gap-x-4 gap-y-0.5">
                    {r.data[row].map((v, ci) => (
                      <span key={ci}><span className="text-fg-3">{coders[ci].name}:</span> {codeLabel(v)}</span>
                    ))}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
