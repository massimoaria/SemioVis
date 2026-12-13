/**
 * State of the Reliability view: the project files loaded only for comparison
 * (never added to the session), the names of the built-in coders and the
 * options. Kept apart from the analysis store: nothing here is saved in a
 * project.
 */
import { create } from 'zustand'
import type { Coder } from '../lib/coders'

interface ReliabilityState {
  files: Coder[]
  sessionName: string
  useApp: boolean
  useSession: boolean
  includeUnreviewed: boolean
  /** SHA-256 of session images, by image id (computed once per image). */
  hashes: Record<string, string | null>
  addFile: (c: Coder) => void
  removeFile: (id: string) => void
  renameFile: (id: string, name: string) => void
  set: (patch: Partial<Pick<ReliabilityState, 'sessionName' | 'useApp' | 'useSession' | 'includeUnreviewed'>>) => void
  setHash: (imageId: string, hash: string | null) => void
}

export const useReliability = create<ReliabilityState>((set) => ({
  files: [],
  sessionName: 'This session',
  useApp: true,
  useSession: true,
  includeUnreviewed: false,
  hashes: {},
  addFile: (c) => set((s) => ({ files: [...s.files, c] })),
  removeFile: (id) => set((s) => ({ files: s.files.filter((c) => c.id !== id) })),
  renameFile: (id, name) => set((s) => ({ files: s.files.map((c) => (c.id === id ? { ...c, name } : c)) })),
  set: (patch) => set(patch),
  setHash: (imageId, hash) => set((s) => ({ hashes: { ...s.hashes, [imageId]: hash } })),
}))
