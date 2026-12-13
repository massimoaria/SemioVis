import { useState } from 'react'
import { Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { useStore, type ImageEntry } from '../../store/analysisStore'
import { discardEdits, editRep, effective } from '../../lib/runner'
import { withEdits } from '../../lib/effective'
import { repStructureOptions, repStructure } from '../../lib/review'
import { useBook } from '../../lib/glossary'
import { cap, human } from '../../lib/labels'
import { num, t, tk } from '../../i18n'
import { bookTerm, bookTermEn, objectName } from '../../i18n/terms'
import { enTitle } from '../../lib/review'
import {
  ROLES, describeEdits, isProcess, kindOf, removeParticipant, removeVector, setKind, setRoles,
  updateParticipant, type Kind,
} from '../../lib/editor'
import type { Participant, RepresentationalResult } from '../../types/analysis'
import { ReviewField } from './ReviewField'
import { InterpretationCard } from './InterpretationCard'

/** How a process vector was found, in words. "eyeline" is a book term (missing terms fall back to English). */
const sourceLabel = (s: string) =>
  s === 'limb' ? t('inspector.vec.limb') : s === 'gaze' ? cap(bookTerm('eyeline')) : t('inspector.vec.line', { participants: bookTerm('participants') })

/** A role chip: the book term, its English original in the tooltip. */
const roleTitle = (role: string) => enTitle(bookTerm(role), bookTermEn(role))

export function RepresentationalInspector({ entry }: { entry: ImageEntry }) {
  const auto = entry.runs.representational.result!
  const r = effective(entry, 'representational') as RepresentationalResult
  const setHover = useStore((s) => s.setHover)
  const setTool = useStore((s) => s.setTool)
  const { ed, cite } = useBook()
  const [open, setOpen] = useState<number | null>(null)
  const id = entry.meta.image_id
  const edits = entry.repEdits
  const process = r.vectors.map((v, i) => ({ v, i })).filter(({ v }) => isProcess(v))
  // People and animals first, then objects, each by confidence.
  const parts = r.participants
    .map((p, i) => ({ p, i }))
    .sort((a, b) => Number(b.p.is_human || b.p.is_animal) - Number(a.p.is_human || a.p.is_animal) || b.p.confidence - a.p.confidence)
  const name = (i: number | null | undefined) => (i == null ? t('inspector.rep.nobody') : (r.participants[i] ? objectName(r.participants[i].label) : '?'))

  return (
    <>
      <ReviewField
        entry={entry} field="rep.structure" label={t('inspector.structure')} headline
        auto={repStructure(withEdits(auto, edits))} options={repStructureOptions(ed)}
        autoStatus={edits ? t('inspector.rep.fromEdits') : undefined}
        autoName={edits ? t('inspector.rep.labelFromEdits') : undefined}
      />

      {edits ? (
        <div className="rounded-lg border border-rep/50 bg-rep-soft px-3 py-2 flex items-start gap-2">
          <div className="flex-1 text-[12px] leading-snug">
            <div className="text-rep-text font-semibold">{t('inspector.rep.edited')}</div>
            <div className="text-fg-2">
              {describeEdits(edits, auto)}.{' '}
              {edits.state === 'running' ? t('inspector.rep.recomputing')
                : edits.state === 'error' ? t('inspector.rep.recomputeFailed')
                  : t('inspector.rep.follows')}
            </div>
          </div>
          <button className="btn min-h-[28px] px-2 text-[12px]" onClick={() => { setOpen(null); discardEdits(id) }}
            title={t('inspector.rep.discardTitle', { participants: bookTerm('participants'), vectors: bookTerm('vectors') })}>
            <RotateCcw className="w-3.5 h-3.5" /> {t('inspector.rep.discard')}
          </button>
        </div>
      ) : (
        <p className="m-0 text-fg-3 text-[12px]">
          {t('inspector.rep.missing', { participant: bookTerm('participant'), vector: bookTerm('vector') })}{' '}
          <button className="underline hover:text-fg" onClick={() => setTool('box')}>{t('inspector.rep.start')}</button>
        </p>
      )}

      <section className="card flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-semibold">{cap(bookTerm('participants'))} <span className="text-fg-3 font-normal">({num(r.participants.length)})</span></h2>
        {parts.length === 0 && <div className="text-fg-3">{t('inspector.rep.noParticipants', { participants: bookTerm('participants') })}</div>}
        <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
          {parts.map(({ p, i }) => (
            <li
              key={i}
              onMouseEnter={() => setHover({ kind: 'participant', index: i })} onMouseLeave={() => setHover(null)}
              className="rounded-md px-1.5 py-1 -mx-1.5 hover:bg-ink-700 focus-within:bg-ink-700"
            >
              <div className="flex items-center gap-2">
                <span className="flex-1 min-w-0 truncate">
                  {objectName(p.label)}{' '}
                  <span className="text-fg-3">{p.added ? t('inspector.rep.addedByYou') : t('inspector.pct', { n: num(Math.round(p.confidence * 100)) })}</span>
                </span>
                {(p.roles ?? []).map((role) => (
                  <span key={role} title={roleTitle(role)} className="px-2 py-0.5 rounded-full bg-rep-soft text-rep-text font-semibold text-[12px]">{bookTerm(role)}</span>
                ))}
                <button aria-label={t('inspector.rep.edit', { name: objectName(p.label) })} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}
                  onFocus={() => setHover({ kind: 'participant', index: i })} className="p-1 text-fg-3 hover:text-fg">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button aria-label={t('inspector.rep.remove', { name: objectName(p.label) })} className="p-1 text-fg-3 hover:text-bad"
                  onClick={() => { setOpen(null); setHover(null); void editRep(id, (e) => removeParticipant(e, i)) }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              {open === i && <ParticipantEditor id={id} index={i} p={p} />}
            </li>
          ))}
        </ul>
      </section>

      <section className="card flex flex-col gap-2">
        <h2 className="m-0 text-[13px] font-semibold">{cap(bookTerm('vectors'))}</h2>
        {process.length === 0 && <div className="text-fg-3">{t('inspector.rep.noVector', { vector: bookTerm('vector'), participants: bookTerm('participants'), conceptual: bookTerm('conceptual'), cite: cite('no_vector') })}</div>}
        <ul className="m-0 p-0 list-none flex flex-col gap-1">
            {process.map(({ v, i }) => (
              <li key={i} className="flex items-center gap-2 rounded px-1 -mx-1 hover:bg-ink-700"
                onMouseEnter={() => setHover({ kind: 'vector', index: i })} onMouseLeave={() => setHover(null)}>
                <span className="flex-1 min-w-0 truncate">
                  <span className="text-fg-3">{t('inspector.colon', { label: `${sourceLabel(v.source ?? 'line')}${v.drawn ? t('inspector.rep.yours') : ''}` })} </span>
                  {name(v.from_participant)} → {name(v.to_participant)}
                </span>
                <button aria-label={t('inspector.rep.removeVector', { vector: bookTerm('vector') })} className="p-1 text-fg-3 hover:text-bad"
                  onClick={() => { setHover(null); void editRep(id, (e) => removeVector(e, i)) }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        <div className="flex justify-between"><span className="text-fg-3">{t('inspector.rep.otherLines')}</span><span>{num(r.vectors.length - process.length)}</span></div>
        <div className="flex justify-between"><span className="text-fg-3">{t('inspector.rep.direction')}</span><span className="capitalize">{r.dominant_direction ? tk(`inspector.dir.${r.dominant_direction}`, human(r.dominant_direction)) : human(r.dominant_direction)}</span></div>
      </section>

      <InterpretationCard entry={entry} meta="representational" />
    </>
  )
}

function ParticipantEditor({ id, index, p }: { id: string; index: number; p: Participant }) {
  // The name as the list shows it (detector classes in the interface language); saved only if changed.
  const [label, setLabel] = useState(objectName(p.label))
  const roles = p.roles ?? []
  const commitLabel = () => {
    const v = label.trim()
    if (v && v !== p.label && v !== objectName(p.label)) void editRep(id, (e) => updateParticipant(e, index, { label: v }))
  }
  const toggle = (role: string) => {
    const next = roles.includes(role) ? roles.filter((x) => x !== role) : [...roles, role]
    void editRep(id, (e) => setRoles(e, index, next))
  }
  return (
    <div className="mt-2 mb-1 flex flex-col gap-2 pl-1">
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <label className="sr-only" htmlFor={`pl-${index}`}>{t('inspector.rep.name')}</label>
        <input id={`pl-${index}`} className="field" value={label} autoFocus
          onChange={(e) => setLabel(e.target.value)} onBlur={commitLabel}
          onKeyDown={(e) => e.key === 'Enter' && (e.currentTarget as HTMLInputElement).blur()} />
        <label className="sr-only" htmlFor={`pk-${index}`}>{t('inspector.rep.kind')}</label>
        <select id={`pk-${index}`} className="field" value={kindOf(p)}
          onChange={(e) => void editRep(id, (ed) => setKind(ed, index, e.target.value as Kind))}>
          <option value="human">{t('inspector.kind.human')}</option>
          <option value="animal">{t('inspector.kind.animal')}</option>
          <option value="object">{t('inspector.kind.object')}</option>
        </select>
      </div>
      <fieldset className="m-0 p-0 border-0 flex flex-wrap gap-1.5">
        <legend className="text-fg-3 text-[12px] mb-1">
          {p.roles_by_analyst ? t('inspector.rep.rolesByYou') : t('inspector.rep.rolesFromVectors', { vectors: bookTerm('vectors') })}
        </legend>
        {ROLES.map((role) => (
          <button key={role} type="button" title={roleTitle(role)} aria-pressed={roles.includes(role)} onClick={() => toggle(role)}
            className={`px-2 py-0.5 rounded-full text-[12px] border ${roles.includes(role)
              ? 'bg-rep text-ink-900 border-rep font-semibold' : 'border-ink-500 text-fg-2 hover:text-fg'}`}>
            {bookTerm(role)}
          </button>
        ))}
        {p.roles_by_analyst && (
          <button type="button" className="text-[12px] text-fg-3 underline hover:text-fg ml-1"
            onClick={() => void editRep(id, (e) => setRoles(e, index, null))}>
            {t('inspector.rep.rolesBack', { vectors: bookTerm('vectors') })}
          </button>
        )}
      </fieldset>
    </div>
  )
}

