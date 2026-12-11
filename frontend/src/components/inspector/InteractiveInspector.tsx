import { useStore, type ImageEntry } from '../../store/analysisStore'
import { effective } from '../../lib/runner'
import {
  DISTANCE_OPTIONS, GAZE_OPTIONS, HORIZONTAL_OPTIONS, VERTICAL_OPTIONS, contactOf, mainDistance,
} from '../../lib/review'
import { useBook } from '../../lib/glossary'
import { cap, human } from '../../lib/labels'
import type { AppSettings, InteractiveResult } from '../../types/analysis'
import { ReviewField } from './ReviewField'
import { InterpretationCard } from './InterpretationCard'
import { ModalityRadar } from './ModalityRadar'

const ORIENTATIONS: AppSettings['codingOrientation'][] = ['naturalistic', 'sensory', 'technological', 'abstract']

export function InteractiveInspector({ entry }: { entry: ImageEntry }) {
  const auto = entry.runs.interactive.result!
  const r = effective(entry, 'interactive') as InteractiveResult
  const setHover = useStore((s) => s.setHover)
  const orientation = useStore((s) => s.settings.codingOrientation)
  const updateSettings = useStore((s) => s.updateSettings)
  const book = useBook()
  const contact = contactOf(r.faces)
  const autoDistance = mainDistance(auto)
  const faces = [...r.faces].map((f, i) => ({ f, i }))
    .sort((a, b) => (b.f.face_bbox[3] - b.f.face_bbox[1]) - (a.f.face_bbox[3] - a.f.face_bbox[1]))

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <span className="eyebrow text-int">Contact</span>
        <div className="font-serif text-[26px] font-semibold leading-tight">
          {contact ? cap(contact) : 'Offer'}
          <span className="text-fg-3 font-sans font-normal text-[13px]">
            {' · '}{r.faces.length ? `${r.faces.filter((f) => f.gaze_type === 'demand').length} of ${r.faces.length} faces look at you` : 'no faces'}
          </span>
        </div>
        <p className="m-0 text-fg-2 leading-snug">{book.gloss(contact ?? 'offer')}</p>
        {r.faces.length > 0 && <p className="m-0 text-fg-3 text-[12px]">Set the gaze of each face below.</p>}
      </div>

      {faces.length > 0 && (
        <section className="card flex flex-col gap-3">
          <h2 className="m-0 text-[13px] font-semibold">Faces</h2>
          {faces.map(({ f, i }, n) => {
            const top = Object.entries(f.emotions).sort((a, b) => b[1] - a[1])[0]
            return (
              <div
                key={f.face_id}
                onMouseEnter={() => setHover({ kind: 'face', index: i })} onMouseLeave={() => setHover(null)}
                className="flex flex-col gap-2 border-t border-ink-600 pt-3 first-of-type:border-0 first-of-type:pt-0"
              >
                <div className="text-fg-3 text-[12px]">
                  Face {n + 1} · {human(f.shot_type)} shot · head turned {Math.round(Math.abs(f.pan_angle))}°
                  {top && top[1] > 0.4 && <> · looks {EXPRESSION[top[0]] ?? top[0]}</>}
                </div>
                <ReviewField
                  entry={entry} field={`int.face.${f.face_id}.gaze`} label="Gaze"
                  auto={auto.faces.find((a) => a.face_id === f.face_id)?.gaze_type ?? f.gaze_type} options={GAZE_OPTIONS}
                />
              </div>
            )
          })}
        </section>
      )}

      <section className="card flex flex-col gap-4">
        {autoDistance && (
          <ReviewField entry={entry} field="int.distance" label="Social distance (main figure)" auto={autoDistance} options={DISTANCE_OPTIONS} />
        )}
        <ReviewField entry={entry} field="int.vertical" label="Vertical angle" auto={auto.vertical_angle}
          options={VERTICAL_OPTIONS} suffix={human(r.power_relation)} />
        <ReviewField entry={entry} field="int.horizontal" label="Horizontal angle" auto={auto.horizontal_angle}
          options={HORIZONTAL_OPTIONS} suffix={`${r.involvement} involvement`} />
      </section>

      <section className="card flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="m-0 text-[13px] font-semibold">{book.t('Modality')}{book.cite('validity_markers')}</h2>
          <span className="text-fg-2">score <span className="text-fg font-semibold">{r.modality_score.toFixed(2)}</span></span>
        </div>
        <ModalityRadar profile={r.modality_profile} orientation={r.coding_orientation} />
        <div className="flex items-center gap-2 text-[12px] text-fg-3">
          <span className="inline-block w-4 border-t-2 border-int" /> this image
          <span className="inline-block w-4 border-t-2 border-dashed border-fg-2 ml-2" /> highest {book.t('modality')} for the orientation
        </div>
        <label htmlFor="coding" className="text-fg-3 mt-1">Coding orientation{book.cite('coding')}</label>
        <select id="coding" className="field capitalize" value={orientation}
          onChange={(e) => updateSettings({ codingOrientation: e.target.value as AppSettings['codingOrientation'] })}>
          {ORIENTATIONS.map((o) => <option key={o} value={o}>{cap(o)}</option>)}
        </select>
      </section>

      <InterpretationCard entry={entry} meta="interactive" />
    </>
  )
}

const EXPRESSION: Record<string, string> = {
  neutral: 'neutral', happiness: 'happy', surprise: 'surprised', sadness: 'sad',
  anger: 'angry', disgust: 'disgusted', fear: 'afraid', contempt: 'contemptuous',
}
