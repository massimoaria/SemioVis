import { Eye, Hand, MoveUpRight, BoxSelect } from 'lucide-react'
import { useStore, type Tool } from '../../store/analysisStore'
import { HelpButton } from '../help/HelpButton'
import { t } from '../../i18n'
import { bookTerm } from '../../i18n/terms'
import { cap } from '../../lib/labels'

/** The tools, in the current language (a function: labels follow a language change). */
const tools = (): { id: Tool; label: string; hint: string; Icon: typeof Hand }[] => [
  { id: 'look', label: t('workspace.tool.look'), hint: t('workspace.tool.lookHint'), Icon: Hand },
  { id: 'box', label: cap(bookTerm('participant')), hint: t('workspace.tool.boxHint', { participant: bookTerm('participant') }), Icon: BoxSelect },
  { id: 'action', label: t('workspace.tool.action'), hint: t('workspace.tool.actionHint', { actor: bookTerm('Actor'), goal: bookTerm('Goal') }), Icon: MoveUpRight },
  { id: 'eyeline', label: t('workspace.tool.eyeline'), hint: t('workspace.tool.eyelineHint', { reacter: bookTerm('Reacter') }), Icon: Eye },
]

/** Drawing tools over the image, for the representational editor. */
export function EditTools() {
  const tool = useStore((s) => s.tool)
  const setTool = useStore((s) => s.setTool)
  const TOOLS = tools()
  const active = TOOLS.find((x) => x.id === tool)!
  return (
    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start pointer-events-none">
      <div role="toolbar" aria-label={t('workspace.tools.label', { meta: bookTerm('meta:representational') })}
        className="pointer-events-auto flex gap-1 rounded-lg bg-ink-850/95 border border-ink-600 p-1 shadow-lg">
        {TOOLS.map(({ id, label, hint, Icon }) => (
          <button
            key={id} title={hint} aria-pressed={tool === id} onClick={() => setTool(id)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-medium ${
              tool === id ? 'bg-rep text-ink-900' : 'text-fg-2 hover:bg-ink-700 hover:text-fg'}`}
          >
            <Icon className="w-4 h-4" aria-hidden /> {label}
          </button>
        ))}
        <HelpButton topic="editor" label={t('workspace.tool.editor')} className="self-center" />
      </div>
      {tool !== 'look' && (
        <div className="rounded-md bg-ink-850/95 border border-ink-600 px-2.5 py-1 text-[12px] text-fg-2">
          {t('workspace.tool.escToStop', { hint: active.hint })}
        </div>
      )}
    </div>
  )
}
