import { useState } from 'react'
import { uploadFiles } from '../../lib/runner'

/** Upload files and keep the errors to show them. */
export function useUpload() {
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const upload = async (files: File[], folder = false) => {
    if (!files.length) return
    setBusy(true)
    setErrors([])
    try {
      setErrors(await uploadFiles(files, { folder }))
    } finally {
      setBusy(false)
    }
  }
  return { upload, busy, errors, clearErrors: () => setErrors([]) }
}
