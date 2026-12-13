import { useState } from 'react'
import { Download, Loader2, Play } from 'lucide-react'
import { useStore } from '../../store/analysisStore'
import { analyseAll, isStale } from '../../lib/runner'
import {
  COLUMNS, PARTICIPANT_COLUMNS, ZONE_COLUMNS, corpusJson, participantRows, rowOf, toCsv, zoneRows, type Row,
} from '../../lib/corpus'
import { summarise } from '../../lib/summary'
import { CompareCard } from './CompareCard'
import { ProjectButtons } from './ProjectButtons'
import { useBook } from '../../lib/glossary'
import { cap, human, METAS } from '../../lib/labels'
import { HelpButton } from '../help/HelpButton'

/** Facets to filter on: the Row column and its heading. */
const FACETS: { col: keyof Row & string; label: string }[] = [
  { col: 'structure_subtype', label: 'Structure' },
  { col: 'contact', label: 'Contact' },
  { col: 'social_distance', label: 'Distance' },
  { col: 'vertical_angle', label: 'Vertical angle' },
  { col: 'composition_type', label: 'Composition' },
  { col: 'reading_path', label: 'Reading path' },
  { col: 'review', label: 'Review' },
]

const TONE = { representational: 'text-rep', interactive: 'text-int', compositional: 'text-comp' }
const SHOWN = ['structure', 'contact', 'distance', 'angle', 'composition', 'path']
const REVIEW: Record<string, string> = { automatic: 'Automatic', confirmed: 'Confirmed', edited: 'Changed by you' }

/** All the images of the session in one table, to compare and export. */
export function CorpusView() {
  const images = useStore((s) => s.images)
  const order = useStore((s) => s.order)
  const select = useStore((s) => s.select)
  const setView = useStore((s) => s.setView)
  const { ed, t } = useBook()
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [pick, setPick] = useState<string[]>([])
  const togglePick = (id: string) =>
    setPick((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-2)))

  const entries = order.map((id) => images[id]).filter(Boolean)
  const rows = entries.map((e) => ({ e, row: rowOf(e) }))
  const shown = rows.filter(({ row }) => Object.entries(filters).every(([c, v]) => !v || String(row[c] ?? '') === v))
  // Images with a missing, failed or outdated result (settings changed since).
  const pending = entries.filter((e) => METAS.some((m) => e.runs[m].state !== 'done' || isStale(e, m))).length
  const running = entries.some((e) => METAS.some((m) => e.runs[m].state === 'running'))

  const values = (col: string) =>
    [...new Set(rows.map(({ row }) => row[col]).filter((v) => v != null && v !== ''))].map(String).sort()

  const label = (col: string, v: string) =>
    col === 'review' ? REVIEW[v] ?? v : col === 'composition_type' ? cap(t(cap(v))) : cap(t(human(v)))

  const save = (text: string, kind: string, ext: 'csv' | 'json') => {
    const url = URL.createObjectURL(new Blob([text], { type: ext === 'csv' ? 'text/csv;charset=utf-8' : 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    const d = new Date()
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    a.download = `semiovis_${kind}_${day}.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  }
  const shownEntries = shown.map((s) => s.e)
  const exportCsv = () => save(toCsv(shown.map((s) => s.row)), 'corpus', 'csv')

  if (!entries.length) {
    return (
      <div className="flex-1 flex flex-col gap-3 items-center justify-center text-fg-3">
        Add images in Analyse to build a corpus, or open a saved project.
        <ProjectButtons save={false} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1200px] mx-auto px-8 py-8 flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2"><h1 className="m-0 font-serif text-[34px] font-semibold">Corpus</h1><HelpButton topic="corpus" label="Corpus" /></div>
            <p className="m-0 mt-1 text-fg-2">
              {entries.length} image{entries.length > 1 ? 's' : ''} in this session
              {pending > 0 && ` · ${pending} not analysed or out of date`}. Labels include your changes.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="btn" disabled={busy || running || pending === 0}
              onClick={async () => { setBusy(true); try { await analyseAll() } finally { setBusy(false) } }}>
              {busy || running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />} Analyse all
            </button>
            <button className="btn btn-primary" disabled={!shown.length} onClick={exportCsv}
              title={`One row per image, ${COLUMNS.length} columns, codes as in the book`}>
              <Download className="w-4 h-4" /> Export CSV{shown.length < rows.length ? ` (${shown.length})` : ''}
            </button>
          </div>
          <div className="basis-full flex justify-between items-start gap-2 flex-wrap">
          <ProjectButtons />
          <div className="flex justify-end items-center gap-2 text-[12px] text-fg-3">
            Also export the {shown.length < rows.length ? 'filtered ' : ''}images as
            <button className="btn min-h-[28px] px-2" disabled={!shown.length}
              title={`One row per participant, ${PARTICIPANT_COLUMNS.length} columns`}
              onClick={() => save(toCsv(participantRows(shownEntries), PARTICIPANT_COLUMNS), 'participants', 'csv')}>
              participants CSV
            </button>
            <button className="btn min-h-[28px] px-2" disabled={!shown.length}
              title={`One row per zone of the grid, ${ZONE_COLUMNS.length} columns`}
              onClick={() => save(toCsv(zoneRows(shownEntries), ZONE_COLUMNS), 'zones', 'csv')}>
              zones CSV
            </button>
            <button className="btn min-h-[28px] px-2" disabled={!shown.length}
              title="Every result after your review, for scripts"
              onClick={() => save(corpusJson(shownEntries, ed), 'corpus', 'json')}>
              JSON
            </button>
          </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 items-end" role="group" aria-label="Filters">
          {FACETS.map(({ col, label: l }) => {
            const vs = values(col)
            if (vs.length < 1) return null
            return (
              <label key={col} className="flex flex-col gap-1 text-[12px] text-fg-3">
                {l}
                <select className="field min-w-[150px]" value={filters[col] ?? ''}
                  onChange={(e) => setFilters({ ...filters, [col]: e.target.value })}>
                  <option value="">All</option>
                  {vs.map((v) => <option key={v} value={v}>{label(col, v)}</option>)}
                </select>
              </label>
            )
          })}
          {Object.values(filters).some(Boolean) && (
            <button className="text-[12px] text-fg-3 underline hover:text-fg pb-2" onClick={() => setFilters({})}>Clear filters</button>
          )}
        </div>

        {pick.length === 2 && images[pick[0]] && images[pick[1]] && (
          <CompareCard a={images[pick[0]]} b={images[pick[1]]} onClose={() => setPick([])} />
        )}
        {pick.length < 2 && entries.length > 1 && (
          <p className="m-0 text-fg-3 text-[12px]">Tick two images to compare them side by side.</p>
        )}

        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="text-left text-fg-3 text-[12px] border-b border-ink-600">
              <th className="py-2 pr-2 font-medium w-8"><span className="sr-only">Compare</span></th>
              <th className="py-2 pr-3 font-medium">Image</th>
              <th className="py-2 pr-3 font-medium">Structure</th>
              <th className="py-2 pr-3 font-medium">Contact</th>
              <th className="py-2 pr-3 font-medium">Distance</th>
              <th className="py-2 pr-3 font-medium">Angle</th>
              <th className="py-2 pr-3 font-medium">Composition</th>
              <th className="py-2 pr-3 font-medium">Reading path</th>
              <th className="py-2 font-medium">Review</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(({ e, row }) => {
              const facts = Object.fromEntries(summarise(e, ed).filter((f) => SHOWN.includes(f.key)).map((f) => [f.key, f]))
              const cellOf = (k: string) => {
                const f = facts[k]
                return f ? <span className={TONE[f.meta]}>{f.value}</span> : <span className="text-fg-3">—</span>
              }
              const state = METAS.some((m) => e.runs[m].state === 'running') ? 'Analysing…'
                : METAS.some((m) => e.runs[m].state === 'error') ? 'Error' : null
              return (
                <tr key={e.meta.image_id} className="border-b border-ink-700 hover:bg-ink-850 cursor-pointer"
                  onClick={() => { select(e.meta.image_id); setView('analyse') }}>
                  <td className="py-2 pr-2" onClick={(ev) => ev.stopPropagation()}>
                    <input type="checkbox" aria-label={`Compare ${e.meta.filename}`}
                      checked={pick.includes(e.meta.image_id)} onChange={() => togglePick(e.meta.image_id)} />
                  </td>
                  <td className="py-2 pr-3">
                    <button className="flex items-center gap-2.5 text-left" onClick={(ev) => { ev.stopPropagation(); select(e.meta.image_id); setView('analyse') }}>
                      <img src={e.url} alt="" className="w-14 h-10 object-cover rounded border border-ink-600" />
                      <span className="max-w-[180px] truncate">{e.meta.filename}</span>
                    </button>
                  </td>
                  <td className="py-2 pr-3">{cellOf('structure')}</td>
                  <td className="py-2 pr-3">{cellOf('contact')}</td>
                  <td className="py-2 pr-3">{cellOf('distance')}</td>
                  <td className="py-2 pr-3">{cellOf('angle')}</td>
                  <td className="py-2 pr-3">{cellOf('composition')}</td>
                  <td className="py-2 pr-3">{cellOf('path')}</td>
                  <td className="py-2 text-fg-2">{state ?? REVIEW[String(row.review)]}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {!shown.length && <p className="text-fg-3">No image matches the filters.</p>}
      </div>
    </div>
  )
}
