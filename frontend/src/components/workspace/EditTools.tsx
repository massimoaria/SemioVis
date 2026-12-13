import { Eye, Hand, MoveUpRight, BoxSelect } from 'lucide-react'
import { useStore, type Tool } from '../../store/analysisStore'
import { HelpButton } from '../help/HelpButton'

const TOOLS: { id: Tool; label: string; hint: string; Icon: typeof Hand }[] = [
  { id: 'look', label: 'Look', hint: 'Look around: scroll to zoom, drag to pan (Esc)', Icon: Hand },
  { id: 'box', label: 'Participant', hint: 'Drag a box around a participant the machine missed', Icon: BoxSelect },
  { id: 'action', label: 'Action', hint: 'Drag from the Actor to the Goal: an arm, a tool, a line of movement', Icon: MoveUpRight },
  { id: 'eyeline', label: 'Eyeline', hint: 'Drag from the Reacter’s eyes to what they look at', Icon: Eye },
]

/** Drawing tools over the image, for the representational editor. */
export function EditTools() {
  const tool = useStore((s) => s.tool)
  const setTool = useStore((s) => s.setTool)
  const active = TOOLS.find((t) => t.id === tool)!
  return (
    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start pointer-events-none">
      <div role="toolbar" aria-label="Edit the representational reading"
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
        <HelpButton topic="editor" label="The editor" className="self-center" />
      </div>
      {tool !== 'look' && (
        <div className="rounded-md bg-ink-850/95 border border-ink-600 px-2.5 py-1 text-[12px] text-fg-2">
          {active.hint} · Esc to stop
        </div>
      )}
    </div>
  )
}
