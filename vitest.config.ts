import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom lets React Testing Library render React components without a real browser.
    environment: 'jsdom',
    setupFiles: './test/setupTests.ts',
    globals: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
})
