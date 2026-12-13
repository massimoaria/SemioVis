import { describe, expect, it } from 'vitest'
import {
  analyse, buildUnits, codingRows, coderFromProject, gazeMatrix, resultRows, settingsConflicts, sha256,
  type CodedImage, type Coder,
} from './coders'
import type { ImageCoding } from './coding'
import { parseProject } from './projectFile'

const coding = (coded: Record<string, string | null>, reviewed: string[], auto = coded,
  faces: ImageCoding['faces'] = []): ImageCoding => ({
  auto, coded, reviewed: Object.fromEntries(reviewed.map((f) => [f, true])), faces,
})
const img = (filename: string, key: string | null, c: ImageCoding, imageId?: string): CodedImage =>
  ({ filename, key, src: '', imageId, coding: c })

describe('units', () => {
  it('match by hash first, then by file name, once per coder', () => {
    const a: Coder = { id: 'a', name: 'A', kind: 'session', images: [img('x.jpg', 'h1', coding({}, []), 'id1'), img('y.jpg', 'h2', coding({}, []))] }
    const b: Coder = { id: 'b', name: 'B', kind: 'file', images: [img('renamed.jpg', 'h1', coding({}, [])), img('Y.JPG', 'other', coding({}, [])), img('z.jpg', 'h3', coding({}, []))] }
    const units = buildUnits([a, b])
    expect(units.map((u) => [u.filename, u.byCoder.map((x) => x?.filename ?? null)])).toEqual([
      ['x.jpg', ['x.jpg', 'renamed.jpg']],
      ['y.jpg', ['y.jpg', 'Y.JPG']],
      ['z.jpg', [null, 'z.jpg']],
    ])
    expect(units[0].imageId).toBe('id1')
  })
})

describe('analysis', () => {
  // Session coder reviewed only rep.structure on image 1; file coder reviewed everything.
  const s: Coder = {
    id: 's', name: 'Session', kind: 'session', images: [
      img('1.jpg', 'h1', coding({ 'rep.structure': 'conceptual:analytical', 'int.vertical': 'eye_level' }, ['rep.structure'],
        { 'rep.structure': 'narrative:transactional', 'int.vertical': 'eye_level' })),
      img('2.jpg', 'h2', coding({ 'rep.structure': 'narrative:transactional', 'int.vertical': 'low' }, [])),
    ],
  }
  const f: Coder = {
    id: 'f', name: 'Second', kind: 'file', images: [
      img('1.jpg', 'h1', coding({ 'rep.structure': 'conceptual:analytical', 'int.vertical': 'high' }, ['rep.structure', 'int.vertical'])),
      img('2.jpg', 'h2', coding({ 'rep.structure': 'narrative:transactional', 'int.vertical': 'low' }, ['rep.structure', 'int.vertical'])),
    ],
  }
  const app: Coder = { ...s, id: 'app', name: 'App', kind: 'app' }
  const coders = [app, s, f]
  const units = buildUnits(coders)

  it('counts only reviewed codes by default; the app gives its automatic codes', () => {
    const res = analyse(units, coders, false)
    const rep = res.find((r) => r.field.id === 'rep.structure')!
    expect(rep.data).toEqual([
      ['narrative:transactional', 'conceptual:analytical', 'conceptual:analytical'],
      ['narrative:transactional', null, 'narrative:transactional'],
    ])
    expect(rep.disagreements).toEqual([0])
    const vert = res.find((r) => r.field.id === 'int.vertical')!
    expect(vert.data).toEqual([['eye_level', null, 'high'], ['low', null, 'low']])
  })

  it('counts every code when unreviewed fields are included', () => {
    const vert = analyse(units, coders, true).find((r) => r.field.id === 'int.vertical')!
    expect(vert.data[0]).toEqual(['eye_level', 'eye_level', 'high'])
  })

  it('gives one kappa per pair of coders and exports summary and long rows', () => {
    const res = analyse(units, coders, true)
    expect(res[res.length - 1].field.id).toBe('int.face.gaze')
    expect(res[0].pairs.map((p) => [p.a, p.b])).toEqual([[0, 1], [0, 2], [1, 2]])
    const rows = resultRows(res, coders)
    expect(rows[0]).toMatchObject({ field: 'rep.structure', level: 'nominal', units: 2, coders: 'App | Session | Second' })
    const long = codingRows(res, units, coders).filter((r) => r.field === 'rep.structure')
    expect(long).toHaveLength(6)
    expect(long[0]).toMatchObject({ unit: 1, filename: '1.jpg', face: null, coder: 'App', value: 'narrative:transactional' })
  })

  it('reports analysis settings that differ', () => {
    expect(settingsConflicts([
      { ...s, settings: { edition: '3rd', gridSize: 3 } },
      { ...f, settings: { edition: '2nd', gridSize: 3 } },
    ])).toEqual(['edition'])
  })
})

describe('gaze per face', () => {
  it('matches faces by overlap and leaves unmatched faces missing', () => {
    const face = (bbox: [number, number, number, number], auto: string, coded = auto, reviewed = true) => ({ bbox, auto, coded, reviewed })
    const s: Coder = { id: 's', name: 'S', kind: 'session', images: [img('1.jpg', 'h', coding({}, [], {}, [
      face([0, 0, 0.2, 0.2], 'demand'), face([0.5, 0.5, 0.7, 0.7], 'offer', 'demand'),
    ]))] }
    const f: Coder = { id: 'f', name: 'F', kind: 'file', images: [img('1.jpg', 'h', coding({}, [], {}, [
      face([0.51, 0.5, 0.71, 0.7], 'offer'),
    ]))] }
    const app: Coder = { ...s, id: 'app', kind: 'app' }
    const { data, index } = gazeMatrix(buildUnits([app, s, f]), [app, s, f], false)
    expect(data).toEqual([['demand', 'demand', null], ['offer', 'demand', 'offer']])
    expect(index).toEqual([{ unit: 0, face: 0 }, { unit: 0, face: 1 }])
  })
})

describe('project as coder', () => {
  it('reads a project file without adding it to the session', async () => {
    const data = 'data:image/png;base64,iVBORw0KGgo='
    const p = parseProject(JSON.stringify({
      app: 'SemioVis', kind: 'project', version: 1, saved: '', settings: { edition: '3rd' },
      images: [{
        file: { name: 'a.png', type: 'image/png', data }, description: '',
        runs: { interactive: { result: { faces: [], vertical_angle: 'low', horizontal_angle: 'oblique', main_social_distance: 'social' }, key: 'k' } },
        overrides: { 'int.vertical': 'high' }, confirmed: {}, repEdits: null, revised: {},
      }],
    }))
    const c = await coderFromProject(p, 'f1', 'Coder B')
    expect(c.kind).toBe('file')
    expect(c.images[0].coding.coded['int.vertical']).toBe('high')
    expect(c.images[0].coding.reviewed['int.vertical']).toBe(true)
    const bytes = await (await fetch(data)).arrayBuffer()
    expect(c.images[0].key).toBe(await sha256(bytes))
    expect(c.images[0].key).toMatch(/^[0-9a-f]{64}$/)
    // No face looks at the viewer: offer, as in the corpus CSV; nothing to review.
    expect(c.images[0].coding.coded['int.contact']).toBe('offer')
    expect(c.images[0].coding.reviewed['int.contact']).toBe(false)
  })
})
