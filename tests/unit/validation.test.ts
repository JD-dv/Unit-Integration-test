import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { isEmail, isRequired, validateLogin } from '../../src/utils/validation'

// Unit tests can use beforeEach() and afterEach() to prepare and clean up.
describe('validation utilities', () => {
  const logger = vi.fn()

  beforeEach(() => {
    logger.mockClear()
  })

  afterEach(() => {
    logger('validation test finished')
  })

  test('isRequired() returns true when text is not empty', () => {
    expect(isRequired('hello')).toBe(true)
  })

  test('isEmail() returns false when text is not an email', () => {
    expect(isEmail('not-an-email')).toBe(false)
  })

  test('validateLogin() returns an error message for missing email', () => {
    expect(validateLogin('', 'password123')).toBe('Email is required')
  })
})
