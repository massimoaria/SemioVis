import { describe, expect, it } from 'vitest'
import { parseProject, PROJECT_VERSION } from './projectFile'

describe('parseProject', () => {
  const ok = { app: 'SemioVis', kind: 'project', version: PROJECT_VERSION, saved: '', settings: {}, images: [] }

  it('accepts a project file', () => {
    expect(parseProject(JSON.stringify(ok)).images).toEqual([])
  })

  it('rejects other files and newer versions', () => {
    expect(() => parseProject('not json')).toThrow(/not a SemioVis project/)
    expect(() => parseProject(JSON.stringify({ app: 'Other' }))).toThrow(/not a SemioVis project/)
    expect(() => parseProject(JSON.stringify({ ...ok, version: PROJECT_VERSION + 1 }))).toThrow(/newer/)
  })
})
