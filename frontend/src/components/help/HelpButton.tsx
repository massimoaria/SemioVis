import { HelpCircle } from 'lucide-react'
import { useHelp } from '../../store/helpStore'
import { t } from '../../i18n'

/** A small "?" that opens the manual at a section. */
export function HelpButton({ topic, label, className = '' }: { topic: string; label: string; className?: string }) {
  const show = useHelp((s) => s.show)
  return (
    <button type="button" onClick={() => show(topic)} title={t('common.help', { topic: label })} aria-label={t('common.help', { topic: label })}
      className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-fg-3 hover:text-fg hover:bg-ink-700 ${className}`}>
      <HelpCircle className="w-4 h-4" />
    </button>
  )
}
