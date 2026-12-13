import type { View } from '../store/analysisStore'
import type { InspectorTab } from '../types/analysis'

/** Manual section for each Inspector tab and each view (ids in docs/manual). */
export const TAB_TOPIC: Record<InspectorTab, string> = {
  representational: 'representational', interactive: 'interactive', compositional: 'compositional',
  colour: 'colour', materiality: 'materiality', text: 'text',
}

export const VIEW_TOPIC: Record<View, string> = {
  analyse: 'workspace', corpus: 'corpus', reliability: 'reliability', report: 'reports', models: 'models', guide: 'introduction',
}

/** Every topic the app opens, for the test that they all exist. */
export const HELP_TOPICS = [
  ...Object.values(TAB_TOPIC), ...Object.values(VIEW_TOPIC),
  'settings', 'layers', 'editor', 'projects', 'exports', 'first-analysis', 'glossary',
]

/** The topic for where the user is now (F1). */
export function currentTopic(view: View, tab: InspectorTab, settingsOpen: boolean, hasImage: boolean): string {
  if (settingsOpen) return 'settings'
  if (view === 'analyse') return hasImage ? TAB_TOPIC[tab] : 'first-analysis'
  return VIEW_TOPIC[view]
}

export const MANUAL_PDF_URL = 'https://github.com/massimoaria/SemioVis/releases/latest'
