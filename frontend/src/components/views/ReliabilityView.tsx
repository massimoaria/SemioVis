import { useEffect, useMemo, useRef, useState } from 'react'
import { Download, FilePlus2, Loader2, X } from 'lucide-react'
import { useStore } from '../../store/analysisStore'
import { useReliability } from '../../store/reliabilityStore'
import { codeImage, fieldLabel, type FieldDef } from '../../lib/coding'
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
import { num, t, tn } from '../../i18n'

const TONE: Record<FieldDef['meta'], string> = {
  representational: 'text-rep', interactive: 'text-int', compositional: 'text-comp', materiality: 'text-comp', text: 'text-comp',
}
const stat = (v: number | null, d = 3) => (v == null ? t('reliability.nd') : num(v, d))
const pct = (v: number | null) => (v == null ? t('reliability.nd') : t('reliability.pct', { n: num(Math.round(v * 100)) }))
/** Names stored in English (they are written to the exports); shown in the current language. */
const APP_CODER = 'SemioVis (automatic)'
const SESSION_CODER = 'This session'
const coderName = (c: Coder) =>
  c.kind === 'app' && c.name === APP_CODER ? t('reliability.coder.app')
    : c.kind === 'session' && c.name === SESSION_CODER ? t('reliability.coder.session') : c.name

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
  const { t: bt } = useBook()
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
      out.push({ id: 'app', name: APP_CODER, kind: 'app', images: appSource })
    }
    if (rel.useSession && sessionImages.length) {
      out.push({ id: 'session', name: rel.sessionName || SESSION_CODER, kind: 'session', images: sessionImages, settings: sessionSettings })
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
        errs.push(t('errors.item', { name: f.name, error: e instanceof Error ? e.message : String(e) }))
      }
    }
    setNotes(errs); setBusy(false)
    if (input.current) input.current.value = ''
  }

  const codeLabel = (v: string | null) => {
    if (v == null) return '—'
    const [a, b] = v.split(':')
    if (b == null) return cap(bt(human(v)))
    return `${cap(bt(cap(a)))} · ${b.split('+').map((x) => bt(human(x))).join(' + ')}`
  }

  const detail = results.find((r) => r.field.id === open) ?? null

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1200px] mx-auto px-8 py-8 flex flex-col gap-5">
        <div>
          <div className="flex items-center gap-2"><h1 className="m-0 font-serif text-[34px] font-semibold">{t('shell.view.reliability')}</h1><HelpButton topic="reliability" label={t('shell.view.reliability')} /></div>
          <p className="m-0 mt-1 text-fg-2 max-w-[780px]">
            {t('reliability.intro')}
          </p>
        </div>

        <section className="card flex flex-col gap-3" aria-label={t('reliability.coders')}>
          <h2 className="m-0 text-[14px] font-semibold">{t('reliability.coders')}</h2>
          <div className="flex flex-col gap-2 text-[13px]">
            {appSource.length > 0 && (
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={rel.useApp} onChange={(e) => rel.set({ useApp: e.target.checked })} />
                <span>{t('reliability.appLabels')}</span>
                <span className="text-fg-3 text-[12px]">
                  {tn('views.images', appSource.length)}{sessionImages.length ? '' : ` · ${t('reliability.from', { name: rel.files[0]?.name ?? '' })}`}
                </span>
              </label>
            )}
            {sessionImages.length > 0 && (
              <div className="flex items-center gap-2">
                <input type="checkbox" aria-label={t('reliability.includeSession')} checked={rel.useSession}
                  onChange={(e) => rel.set({ useSession: e.target.checked })} />
                <input className="field w-[260px] flex-none" aria-label={t('reliability.sessionCoderName')} value={rel.sessionName === SESSION_CODER ? t('reliability.coder.session') : rel.sessionName}
                  onChange={(e) => rel.set({ sessionName: e.target.value })} />
                <span className="text-fg-3 text-[12px]">{t('reliability.thisSession')} · {tn('views.images', sessionImages.length)}</span>
              </div>
            )}
            {rel.files.map((c) => (
              <div key={c.id} className="flex items-center gap-2">
                <span className="w-[13px]" />
                <input className="field w-[260px] flex-none" aria-label={t('reliability.coderName')} value={c.name}
                  onChange={(e) => rel.renameFile(c.id, e.target.value)} />
                <span className="text-fg-3 text-[12px]">{t('reliability.projectFile')} · {tn('views.images', c.images.length)}</span>
                <button className="text-fg-3 hover:text-fg" aria-label={t('reliability.remove', { name: c.name })} onClick={() => rel.removeFile(c.id)}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button className="btn" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <FilePlus2 className="w-4 h-4" />} {t('reliability.addFile')}
            </button>
            <input ref={input} type="file" accept=".json,application/json" multiple className="hidden"
              onChange={(e) => addFiles(e.target.files)} />
            <span className="text-[12px] text-fg-3">{t('reliability.addFileNote')}</span>
          </div>
          <label className="flex items-center gap-2 text-[13px]">
            <input type="checkbox" checked={rel.includeUnreviewed} onChange={(e) => rel.set({ includeUnreviewed: e.target.checked })} />
            {t('reliability.includeUnreviewed')}
          </label>
          <p className="m-0 text-[12px] text-fg-3 max-w-[820px]">
            {rel.includeUnreviewed
              ? t('reliability.unreviewedOn')
              : t('reliability.unreviewedOff')}
          </p>
          {notes.map((n) => <p key={n} className="m-0 text-[12px] text-red-400">{n}</p>)}
          {conflicts.length > 0 && (
            <p className="m-0 text-[12px] text-amber-400">
              {t('reliability.conflicts', { list: conflicts.join(', ') })}
            </p>
          )}
          {coders.length >= 2 && unmatched > 0 && (
            <p className="m-0 text-[12px] text-fg-3">
              {tn('reliability.unmatched', unmatched)}
            </p>
          )}
        </section>

        {coders.length < 2 && (
          <p className="text-fg-3 m-0">
            {humans === 0 && !sessionImages.length
              ? t('reliability.needImages')
              : t('reliability.needTwo')}
          </p>
        )}

        {results.length > 0 && (
          <>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="m-0 text-[16px] font-semibold">{t('reliability.byField')}</h2>
              <div className="flex gap-2">
                <button className="btn" title={t('reliability.resultsTitle', { n: num(RESULT_COLUMNS.length) })}
                  onClick={() => download(toCsv(resultRows(results, coders), RESULT_COLUMNS), 'reliability', 'csv')}>
                  <Download className="w-4 h-4" /> {t('reliability.resultsCsv')}
                </button>
                <button className="btn" title={t('reliability.codingsTitle')}
                  onClick={() => download(toCsv(codingRows(results, units, coders), CODING_COLUMNS), 'codings', 'csv')}>
                  <Download className="w-4 h-4" /> {t('reliability.codingsCsv')}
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
                  <th className="py-2 pr-3 font-medium">{t('reliability.field')}</th>
                  <th className="py-2 pr-3 font-medium">{t('views.imagesHeading')}</th>
                  <th className="py-2 pr-3 font-medium">{t('reliability.agreement')}</th>
                  <th className="py-2 pr-3 font-medium">{t('reliability.alphaCol')}</th>
                  <th className="py-2 pr-3 font-medium">{t(coders.length > 2 ? 'reliability.kappaMeanCol' : 'reliability.kappaCol')}</th>
                  <th className="py-2 font-medium">{t('reliability.alphaReading')}</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.field.id} aria-expanded={open === r.field.id}
                    className={`border-b border-ink-700 hover:bg-ink-850 cursor-pointer ${open === r.field.id ? 'bg-ink-850' : ''}`}
                    onClick={() => { setOpen(open === r.field.id ? null : r.field.id); setPair(0) }}>
                    <td className="py-2 pr-3">
                      <span className={TONE[r.field.meta]}>{fieldLabel(r.field)}</span>
                      {r.field.level === 'ordinal' && <span className="text-fg-3 text-[11px]"> · {t('reliability.ordinal')}</span>}
                    </td>
                    <td className="py-2 pr-3">{r.gaze ? tn('reliability.faces', r.units) : num(r.units)}</td>
                    <td className="py-2 pr-3">{pct(r.agreement)}</td>
                    <td className="py-2 pr-3">
                      {stat(r.alpha)}{r.ci && <span className="text-fg-3"> ({t('reliability.interval', { lo: stat(r.ci[0], 2), hi: stat(r.ci[1], 2) })})</span>}
                    </td>
                    <td className="py-2 pr-3">{stat(r.kappaMean)}</td>
                    <td className="py-2 text-fg-2">{r.units ? alphaReading(r.alpha) : t('reliability.noPair')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {detail && (
              <FieldDetail r={detail} coders={coders} units={units} pair={pair} setPair={setPair}
                codeLabel={codeLabel} coderName={coderName} onClose={() => setOpen(null)}
                openImage={(id) => { select(id); setView('analyse') }} />
            )}
            <p className="m-0 text-[12px] text-fg-3 max-w-[860px]">
              {t('reliability.footnote', { reps: num(1000), hi: num(0.8, 3), lo: num(0.667, 3), nd: t('reliability.nd') })}
            </p>
          </>
        )}
      </div>
    </div>
  )
}

function FieldDetail({ r, coders, units, pair, setPair, codeLabel, coderName, onClose, openImage }: {
  r: FieldResult
  coders: Coder[]
  units: ReturnType<typeof buildUnits>
  pair: number
  setPair: (i: number) => void
  codeLabel: (v: string | null) => string
  coderName: (c: Coder) => string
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
    <section className="card flex flex-col gap-4" aria-label={t('reliability.details', { field: fieldLabel(r.field) })}>
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[14px] font-semibold">{fieldLabel(r.field)}</h2>
        <button className="text-fg-3 hover:text-fg" aria-label={t('reliability.closeDetails')} onClick={onClose}><X className="w-4 h-4" /></button>
      </div>

      <table className="border-collapse text-[13px] w-fit">
        <thead>
          <tr className="text-left text-fg-3 text-[12px] border-b border-ink-600">
            <th className="py-1.5 pr-4 font-medium">{t('reliability.pair')}</th>
            <th className="py-1.5 pr-4 font-medium">{t('views.imagesHeading')}</th>
            <th className="py-1.5 pr-4 font-medium">{t('reliability.agreement')}</th>
            <th className="py-1.5 pr-4 font-medium">κ{r.field.level === 'ordinal' ? ` (${t('reliability.weighted')})` : ''}</th>
            <th className="py-1.5 font-medium">{t('reliability.kappaReading')}</th>
          </tr>
        </thead>
        <tbody>
          {r.pairs.map((x, i) => (
            <tr key={`${x.a}-${x.b}`} onClick={() => setPair(i)}
              className={`border-b border-ink-700 cursor-pointer hover:bg-ink-850 ${i === pair ? 'font-semibold' : ''}`}>
              <td className="py-1.5 pr-4">{coderName(coders[x.a])} ~ {coderName(coders[x.b])}</td>
              <td className="py-1.5 pr-4">{num(x.n)}</td>
              <td className="py-1.5 pr-4">{pct(x.agreement)}</td>
              <td className="py-1.5 pr-4">{stat(x.kappa)}</td>
              <td className="py-1.5 text-fg-2">{x.n ? kappaReading(x.kappa) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {p && cats.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <h3 className="m-0 text-[13px] font-semibold">
            {t('reliability.crossTab', { a: coderName(coders[p.a]), b: coderName(coders[p.b]) })}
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
          {t('reliability.disagreements', { n: num(r.disagreements.length) })}{r.disagreements.length > MAX ? ` (${t('reliability.firstShown', { n: num(MAX) })})` : ''}
        </h3>
        {r.disagreements.length === 0 && <p className="m-0 text-[12px] text-fg-3">{t('reliability.allAgree')}</p>}
        <ul className="m-0 p-0 list-none flex flex-col gap-1">
          {r.disagreements.slice(0, MAX).map((row) => {
            const g = r.gaze?.[row]
            const u = units[g ? g.unit : row]
            return (
              <li key={row}>
                <button disabled={!u.imageId} onClick={() => u.imageId && openImage(u.imageId)}
                  className="w-full flex items-center gap-3 text-left text-[13px] py-1 px-1 rounded hover:bg-ink-850 disabled:hover:bg-transparent"
                  title={u.imageId ? t('reliability.openInAnalyse') : t('reliability.notInSession')}>
                  <img src={u.src} alt="" className="w-12 h-9 object-cover rounded border border-ink-600" />
                  <span className="w-[180px] truncate">{u.filename}{g ? ` · ${t('reliability.face', { n: num(g.face + 1) })}` : ''}</span>
                  <span className="flex flex-wrap gap-x-4 gap-y-0.5">
                    {r.data[row].map((v, ci) => (
                      <span key={ci}><span className="text-fg-3">{t('reliability.coderSays', { name: coderName(coders[ci]) })}</span> {codeLabel(v)}</span>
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
