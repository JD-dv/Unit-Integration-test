import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { Todo } from '../../src/components/Todo'

// This integration test checks input state, button clicks, and rendered list items.
describe('Todo', () => {
  test('adds a todo item after typing and clicking the button', async () => {
    const user = userEvent.setup()

    render(<Todo />)

    await user.type(screen.getByLabelText(/new todo/i), 'Study Vitest')
    await user.click(screen.getByRole('button', { name: /add todo/i }))

    expect(screen.getByText('Study Vitest')).toBeInTheDocument()
  })
})
