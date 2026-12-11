import { Loader2 } from 'lucide-react'
import type { BackendStartError } from '../../api/client'
import { Logo } from './Logo'

export function StartupScreen({ elapsed, error }: { elapsed: number; error: BackendStartError | null }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-4 p-8 text-center">
      <Logo size={44} />
      {error ? (
        <>
          <h1 className="font-serif text-[24px] font-semibold text-bad m-0">SemioVis could not start</h1>
          <p className="text-fg-2 max-w-md m-0">{error.message}</p>
          {error.logDir && <p className="text-fg-3 text-[12px] select-all m-0">Log folder: {error.logDir}</p>}
        </>
      ) : (
        <>
          <h1 className="font-serif text-[24px] font-semibold m-0">Starting SemioVis</h1>
          <p className="text-fg-3 max-w-sm m-0 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            {elapsed < 20 ? 'Loading the analysis engine…' : 'The first launch takes longer while the engine initialises…'}
          </p>
        </>
      )}
    </div>
  )
}
