import { describe, expect, test } from 'vitest'
import { add, divide, subtract } from '../../src/utils/math'

// Unit tests check one plain TypeScript function at a time.
describe('math utilities', () => {
  test('add() uses expect() and toBe() to check a number result', () => {
    expect(add(2, 3)).toBe(5)
  })

  test('subtract() returns the difference between two numbers', () => {
    expect(subtract(10, 4)).toBe(6)
  })

  test('divide() uses toThrow() when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero')
  })
})
