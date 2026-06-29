import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'

// This file runs before each Vitest test file.
// It adds helpful matchers like toBeInTheDocument() for React Testing Library.
// cleanup() removes rendered components after each test so tests do not affect each other.
afterEach(() => {
  cleanup()
})
