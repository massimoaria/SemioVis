import { forwardRef } from 'react'

/** Hidden input that picks a whole folder (all its files, sub-folders included). */
export const FolderInput = forwardRef<HTMLInputElement, { onFiles: (files: File[]) => void }>(
  function FolderInput({ onFiles }, ref) {
    return (
      <input
        ref={ref} type="file" multiple hidden
        {...{ webkitdirectory: '', directory: '' }}
        onChange={(e) => { onFiles(Array.from(e.target.files ?? [])); e.target.value = '' }}
      />
    )
  },
)
