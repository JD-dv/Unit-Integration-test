import { describe, expect, it } from 'vitest'
import { capitalize, fullName, getInitials } from '../../src/utils/string'

// Unit tests are great for small functions that return predictable values.
describe('string utilities', () => {
  it('capitalize() changes the first letter to uppercase', () => {
    expect(capitalize('student')).toBe('Student')
  })

  it('fullName() uses toBe() to check the exact string', () => {
    expect(fullName('Ada', 'Lovelace')).toBe('Ada Lovelace')
  })

  it('getInitials() uses toEqual() to compare the returned value', () => {
    expect(getInitials('Ada', 'Lovelace')).toEqual('AL')
  })
})
