import { useStore, type ImageEntry } from '../../store/analysisStore'
import { summarise } from '../../lib/summary'
import { useBook } from '../../lib/glossary'
import { t } from '../../i18n'

const TONE = { representational: 'text-rep', interactive: 'text-int', compositional: 'text-comp' }
const SHOWN = ['structure', 'contact', 'distance', 'angle', 'composition', 'path']

/** One line per metafunction, so the reading of the whole image stays in view. */
export function AcrossCard({ entry }: { entry: ImageEntry }) {
  const setTab = useStore((s) => s.setTab)
  const { ed } = useBook()
  const facts = summarise(entry, ed).filter((f) => SHOWN.includes(f.key))
  if (!facts.length) return null

  return (
    <section className="card flex flex-col gap-2">
      <h2 className="m-0 text-[13px] font-semibold">{t('inspector.across')}</h2>
      {facts.map((f) => (
        <button key={f.key} onClick={() => setTab(f.meta)} className="flex justify-between gap-3 text-left hover:bg-ink-700 rounded px-1 -mx-1 py-0.5">
          <span className="text-fg-3">{f.label}</span>
          <span className={`${TONE[f.meta]} text-right`}>{f.value}</span>
        </button>
      ))}
    </section>
  )
}
