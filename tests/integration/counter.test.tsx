import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { Counter } from '../../src/components/Counter'

// Integration tests check how component state and user actions work together.
describe('Counter', () => {
  test('userEvent.click() updates the count on screen', async () => {
    const user = userEvent.setup()

    render(<Counter />)

    expect(screen.getByText('Count: 0')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: "Add one" }))

    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })
})
