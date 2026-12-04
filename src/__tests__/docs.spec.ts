import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = join(__dirname, '..', '..')
const read = (file: string) => readFileSync(join(root, file), 'utf8')

describe('case study', () => {
  const text = read('docs/case-study.md')
  const english = text.slice(text.indexOf('## English'), text.indexOf('## Portfolio fields'))

  it('has an English part before the portfolio fields', () => {
    expect(text).toContain('## English')
    expect(text.indexOf('## English')).toBeLessThan(text.indexOf('## Portfolio fields'))
  })

  it('English part has Problem, Process, Decisions and Result', () => {
    for (const heading of ['Problem', 'Process', 'Decisions', 'Result']) {
      expect(english).toContain(`### ${heading}`)
    }
  })

  it('ends with the portfolio fields block', () => {
    const block = text.slice(text.indexOf('## Portfolio fields'))
    for (const key of ['summary:', 'context:', 'decisions:', 'challenges:']) {
      expect(block).toContain(key)
    }
  })

  it('has no pending-work markers', () => {
    expect(text).not.toMatch(/\b(TODO|TBD|XXX)\b/)
    expect(read('docs/metrics-baseline.md')).not.toMatch(/\b(TODO|TBD|XXX)\b/)
  })
})

describe('README', () => {
  const readme = read('README.md')

  it('has no placeholders', () => {
    expect(readme).not.toContain('<new-name')
  })

  it('does not mention the removed CSS frameworks', () => {
    expect(readme).not.toMatch(/bootstrap|coreui/i)
  })

  it('links the case study and documents the test script', () => {
    expect(readme).toContain('./docs/case-study.md')
    expect(readme).toContain('npm run test')
  })
})
