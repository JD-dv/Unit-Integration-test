import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { LoginForm } from '../../src/components/LoginForm'
import { login } from '../../src/services/auth'

// vi.mock() replaces the real auth service so this test stays fast and predictable.
vi.mock('../../src/services/auth', () => ({
  login: vi.fn(),
}))

// Integration tests check forms, validation, state, and mocked services together.
describe('LoginForm', () => {
  test('shows a validation message when the email is missing', async () => {
    const user = userEvent.setup()

    render(<LoginForm />)

    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByRole('status')).toHaveTextContent('Email is required')
  })

  test('calls the mocked login service and shows a welcome message', async () => {
    const user = userEvent.setup()
    vi.mocked(login).mockResolvedValue({ name: 'Student' })

    render(<LoginForm />)

    await user.type(screen.getByLabelText(/email/i), 'student@example.com')
    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(login).toHaveBeenCalledWith('student@example.com', 'password123')
    expect(await screen.findByText('Welcome, Student!')).toBeInTheDocument()
  })
})
