import { create } from 'zustand'
import { useStore } from './analysisStore'

/** Contextual help: the side panel open on a manual section, and the section the Manual view shows. */
interface HelpState {
  section: string | null
  guideSection: string | null
  show: (section: string) => void
  close: () => void
  setGuideSection: (section: string | null) => void
}

export const useHelp = create<HelpState>((set) => ({
  section: null,
  guideSection: null,
  // Settings is a modal <dialog> above everything: close it so the panel can be read.
  show: (section) => { useStore.getState().setSettingsOpen(false); set({ section }) },
  close: () => set({ section: null }),
  setGuideSection: (guideSection) => set({ guideSection }),
}))
