import { BookOpen, Cpu, FileText, LayoutGrid, ScanSearch, Scale, Settings } from 'lucide-react'
import { useStore, type View } from '../../store/analysisStore'
import { t } from '../../i18n'

const ITEMS: { view: View; Icon: typeof ScanSearch }[] = [
  { view: 'analyse', Icon: ScanSearch },
  { view: 'corpus', Icon: LayoutGrid },
  { view: 'reliability', Icon: Scale },
  { view: 'report', Icon: FileText },
  { view: 'models', Icon: Cpu },
  { view: 'guide', Icon: BookOpen },
]

export function Rail() {
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const openSettings = useStore((s) => s.setSettingsOpen)
  const btn = (active: boolean) =>
    `w-11 h-11 rounded-[10px] flex items-center justify-center ${active ? 'bg-ink-700 text-fg' : 'text-fg-3 hover:text-fg'}`

  return (
    <nav aria-label={t('shell.nav')} className="flex flex-col items-center gap-1.5 px-2 py-3.5 border-r border-ink-600 bg-ink-850">
      {ITEMS.map(({ view: v, Icon }) => {
        const label = t(`shell.view.${v}` as const)
        return (
        <button key={v} aria-label={label} title={label} aria-current={view === v ? 'page' : undefined}
          onClick={() => setView(v)} className={btn(view === v)}>
          <Icon className="w-5 h-5" strokeWidth={1.7} />
        </button>
      )})}
      <button aria-label={t('shell.settings')} title={t('shell.settings')} onClick={() => openSettings(true)} className={`${btn(false)} mt-auto`}>
        <Settings className="w-5 h-5" strokeWidth={1.7} />
      </button>
    </nav>
  )
}
