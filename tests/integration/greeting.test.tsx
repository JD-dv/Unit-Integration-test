import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { Greeting } from '../../src/components/Greeting'

// This integration test renders a React component and checks what the user sees.
describe('Greeting', () => {
  test('shows a greeting with the provided name', () => {
    render(<Greeting name="Ada" />)

    expect(screen.getByRole('heading', { name: 'Hello, Ada!' })).toBeInTheDocument()
  })
})
